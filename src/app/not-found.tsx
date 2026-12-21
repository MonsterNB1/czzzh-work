import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid-bg flex min-h-screen items-center justify-center px-5 pt-28 pb-20">
      <div className="photo-shadow relative w-full max-w-[540px] rotate-[-1.2deg]">
        <span className="tape -top-3 left-8 -rotate-3" style={{ width: 56, height: 15 }} />
        <div className="torn-paper bg-[#fbf9f1] px-7 pt-9 pb-14 md:px-11 md:pt-11 md:pb-16">
          <p className="note type text-[10px] tracking-[0.22em] text-[#7d7d73] md:text-[11px]">
            ERROR · PAGE NOT FOUND
          </p>
          <p className="zh mt-3 text-[54px] font-bold leading-none text-marker md:text-[64px]">
            404
          </p>
          <h1 className="hand mt-2 text-[24px] leading-tight text-ink-blue md:text-[30px]">
            这页被撕走了
          </h1>
          <p className="note mt-3 max-w-[380px] text-[12.5px] leading-[1.8] text-[#2f2f2c] md:text-[13.5px]">
            你要找的页面不在这个本子里，可能是地址写错了，或者它已经被挪到了别的角落。
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/"
              className="hand ink-link pb-1 text-[13px] text-marker transition-colors hover:text-[#a52a2c] md:text-[14px]"
            >
              ← 回首页
            </Link>
            <Link
              href="/works"
              className="hand ink-link pb-1 text-[13px] text-marker transition-colors hover:text-[#a52a2c] md:text-[14px]"
            >
              去看作品 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}