import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-14">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
      <ul className="mt-10 flex w-full flex-col gap-6">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard id={link.id} title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
