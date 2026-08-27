import Link from "next/link";

export default function BackHome() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 transition hover:text-stone-900"
    >
      <span aria-hidden>←</span>
      返回首頁
    </Link>
  );
}
