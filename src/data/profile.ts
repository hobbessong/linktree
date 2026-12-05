// 페이지에 표시할 프로필과 링크 목록입니다.
// 내용을 바꾸려면 이 파일만 고치면 됩니다.

export type LinkItem = {
  id: string; // 클릭 수 집계에 쓸 고유 값 (바꾸면 집계가 따로 쌓입니다)
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  // public/ 폴더 기준 경로 (예: "/profile.jpg"). 비워두면 이름 첫 글자로 표시합니다.
  avatar?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "송진백",
  bio: "아무것도 안 하면 아무 일도 안 일어난다",
  links: [
    // 아래 주소는 예시입니다. 실제 주소로 바꿔주세요.
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "blog", title: "블로그", url: "https://example.com/blog" },
    { id: "instagram", title: "Instagram", url: "https://www.instagram.com/" },
  ],
};
