import { AnnounceIcon, CommentIcon, HeartIcon, ImageIcon } from "@/components/icons";
import { postKindStyles, publishedBy, type Post } from "@/lib/feed-data";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const kindStyle = postKindStyles[post.kind];

  return (
    <article className="rounded-[20px] border border-line bg-card px-[22px] py-5 shadow-[0_4px_16px_-12px_rgba(120,90,60,.5)]">
      <header className="mb-3.5 flex items-center gap-3">
        <div
          className="flex h-11 w-11 flex-none items-center justify-center rounded-full"
          style={{ backgroundColor: post.avatar.bg, color: post.avatar.color }}
        >
          {post.avatar.type === "initial" ? (
            <span className="font-heading text-[17px] font-semibold">{post.avatar.initial}</span>
          ) : (
            <AnnounceIcon />
          )}
        </div>
        <div className="flex-1">
          <h2 className="font-heading text-[16.5px] font-semibold text-ink">{post.author}</h2>
          <div className="text-[12.5px] text-muted">
            {post.time} · {publishedBy}
          </div>
        </div>
        <div
          className="flex items-center gap-[7px] rounded-full px-3 py-1.5"
          style={{ backgroundColor: kindStyle.bg }}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: kindStyle.dot }}
          />
          <span
            className="text-[12px] font-extrabold tracking-[.5px]"
            style={{ color: kindStyle.text }}
          >
            {kindStyle.label}
          </span>
        </div>
      </header>

      <div className="mb-2.5 text-[12.5px] text-muted">Para: {post.audience}</div>

      <p className="text-[15.5px] leading-[1.55] text-body">{post.body}</p>

      {post.photoLabel ? (
        <div className="mt-3.5 flex h-[200px] flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-dashed border-photo-line bg-photo-bg text-photo-text">
          <ImageIcon />
          <span className="text-[13.5px]">{post.photoLabel}</span>
        </div>
      ) : null}

      <footer className="mt-4 flex items-center gap-[18px] border-t border-card-line pt-3.5">
        <span
          aria-label={`${post.likes} me gusta`}
          className="flex items-center gap-[7px] text-sm font-bold text-coral"
        >
          <HeartIcon />
          {post.likes}
        </span>
        <span
          aria-label={`${post.comments} ${post.comments === 1 ? "comentario" : "comentarios"}`}
          className="flex items-center gap-[7px] text-sm font-bold text-muted-strong"
        >
          <CommentIcon />
          {post.comments}
        </span>
        <span className="flex-1" />
        <a href="#" className="text-sm font-extrabold text-brand-strong">
          Editar
        </a>
      </footer>
    </article>
  );
}
