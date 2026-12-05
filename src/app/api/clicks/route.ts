import { NextResponse } from "next/server";
import { getMongoClient, DB_NAME } from "@/lib/mongodb";
import { profile } from "@/data/profile";

// 요청마다 DB를 읽어야 하므로 정적 캐시를 끕니다.
export const dynamic = "force-dynamic";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

const validIds = new Set(profile.links.map((link) => link.id));

function clicksCollection() {
  const client = getMongoClient();
  return client ? client.db(DB_NAME).collection<ClickDoc>("clicks") : null;
}

const notConfigured = () =>
  NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });

// 링크 클릭 1회 기록: body = { "id": "<링크 id>" }
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청 형식입니다." }, { status: 400 });
  }
  // profile.ts에 등록된 링크만 집계해서, 임의의 값이 DB에 쌓이지 않게 합니다.
  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  const clicks = clicksCollection();
  if (!clicks) return notConfigured();

  try {
    await clicks.updateOne(
      { _id: id },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[clicks] 기록 실패", error);
    return NextResponse.json({ error: "클릭을 기록하지 못했습니다." }, { status: 500 });
  }
}

// 링크별 클릭 수 조회: { "github": 3, "blog": 0, ... }
export async function GET() {
  const clicks = clicksCollection();
  if (!clicks) return notConfigured();

  try {
    const docs = await clicks.find({}, { projection: { count: 1 } }).toArray();
    const counts: Record<string, number> = Object.fromEntries(
      profile.links.map((link) => [link.id, 0]),
    );
    for (const doc of docs) {
      if (doc._id in counts) counts[doc._id] = doc.count;
    }
    return NextResponse.json(counts);
  } catch (error) {
    console.error("[clicks] 조회 실패", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
