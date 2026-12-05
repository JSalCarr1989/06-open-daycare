import { CameraIcon } from "@/components/icons";
import { composerPlaceholder, teacher } from "@/lib/feed-data";

export function Composer() {
  return (
    <a
      href="#"
      className="mb-6 flex items-center gap-3.5 rounded-[18px] border border-line bg-card px-[18px] py-3.5 shadow-[0_4px_14px_-10px_rgba(120,90,60,.4)]"
    >
      <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-avatar font-heading text-base font-semibold text-white">
        {teacher.initial}
      </div>
      <span className="flex-1 text-[15px] text-muted">{composerPlaceholder}</span>
      <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-xl bg-peach-soft text-coral">
        <CameraIcon />
      </span>
    </a>
  );
}
