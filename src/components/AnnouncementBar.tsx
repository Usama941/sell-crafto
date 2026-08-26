import { phoneHref } from "@/lib/site";

type AnnouncementBarProps = {
  announcement: string;
  phone: string;
};

export default function AnnouncementBar({
  announcement,
  phone,
}: AnnouncementBarProps) {
  return (
    <div
      data-site-announcement
      className="fixed inset-x-0 top-0 z-[60] bg-signature-gradient text-off-white"
    >
      <div className="content-width flex h-9 items-center justify-between gap-4 px-6 text-xs md:px-10 md:text-sm">
        <p className="truncate font-medium tracking-tight">{announcement}</p>
        <a
          href={phoneHref(phone)}
          className="shrink-0 font-medium underline-offset-4 transition-opacity hover:opacity-80 md:no-underline md:hover:underline"
        >
          <span className="hidden sm:inline">Call us · </span>
          {phone}
        </a>
      </div>
    </div>
  );
}
