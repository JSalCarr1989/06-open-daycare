import { AppSidebar } from "@/components/app-sidebar";
import { Composer } from "@/components/composer";
import { PostCard } from "@/components/post-card";
import { feedHeader, posts } from "@/lib/feed-data";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-cream">
      <AppSidebar />

      <main className="h-screen min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[760px] px-4 pb-20 pt-8 sm:px-10 sm:pt-[34px]">
          <div className="mb-6">
            <div className="mb-1 text-[12.5px] font-extrabold tracking-[.8px] text-brand">
              {feedHeader.kicker}
            </div>
            <h1 className="font-heading text-[30px] font-semibold text-ink">
              {feedHeader.greeting}
            </h1>
            <p className="mt-[5px] text-[14.5px] text-muted-strong">{feedHeader.subtitle}</p>
          </div>

          <Composer />

          <div className="mb-3.5 flex items-center gap-3.5">
            <span className="text-[12.5px] font-extrabold tracking-[.8px] text-label">
              PUBLICADO HOY
            </span>
            <span className="h-px flex-1 bg-divider" />
          </div>

          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
