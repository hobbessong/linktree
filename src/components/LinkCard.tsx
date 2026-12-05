"use client";

type Props = {
  id: string;
  title: string;
  url: string;
};

// 페이지 이동을 막지 않도록 sendBeacon으로 보내고, 안 되면 keepalive fetch로 보냅니다.
function recordClick(id: string) {
  const body = JSON.stringify({ id });
  try {
    if (navigator.sendBeacon?.("/api/clicks", new Blob([body], { type: "application/json" }))) {
      return;
    }
  } catch {
    // 아래 fetch로 대신 보냅니다.
  }
  fetch("/api/clicks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    // 집계 실패가 링크 이동을 방해하면 안 되므로 조용히 넘어갑니다.
  });
}

export default function LinkCard({ id, title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(id)}
      // 마우스 가운데 버튼으로 새 탭에서 열 때도 집계합니다.
      onAuxClick={(e) => {
        if (e.button === 1) recordClick(id);
      }}
      className="block w-full rounded-xl border border-neutral-300 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 active:translate-y-0 dark:border-neutral-700 dark:bg-neutral-900 dark:focus-visible:outline-neutral-100"
    >
      {title}
    </a>
  );
}
