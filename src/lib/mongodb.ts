import { MongoClient } from "mongodb";

// 개발 모드에서는 파일을 고칠 때마다 모듈이 다시 로드되므로,
// 연결이 계속 늘어나지 않게 클라이언트를 globalThis에 한 번만 만들어 둡니다.
const globalForMongo = globalThis as unknown as { _mongoClient?: MongoClient };

/** MONGODB_URI가 없으면 null을 돌려줍니다. (DB 없이도 페이지는 동작해야 하므로) */
export function getMongoClient(): MongoClient | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._mongoClient) {
    // 드라이버는 첫 작업 때 자동으로 연결합니다.
    globalForMongo._mongoClient = new MongoClient(uri);
  }
  return globalForMongo._mongoClient;
}

export const DB_NAME = process.env.MONGODB_DB ?? "linktree";
