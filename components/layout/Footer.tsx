import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div>
            <span className="text-2xl font-black text-white tracking-tight">
              学引力
            </span>
            <p className="text-xs tracking-widest uppercase text-neutral-500 mt-1">
              Learngravity
            </p>
          </div>
          <p className="text-sm leading-relaxed">
            知识引力场，让探索自然发生。
            <br />
            广东佛山专注初高中数学教育。
          </p>
          <p className="text-xs text-neutral-600 mt-4">
            © {new Date().getFullYear()} 学引力. 保留所有权利。
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white text-sm font-semibold mb-1">快速导航</h4>
          {[
            { label: "首页", href: "/" },
            { label: "课程介绍", href: "/courses" },
            { label: "关于我们", href: "/about" },
            { label: "联系我们", href: "/contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white text-sm font-semibold mb-1">联系我们</h4>
          <p className="text-sm">
            电话：
            <a
              href="tel:19800370192"
              className="text-brand-light hover:text-white transition-colors"
            >
              19800370192
            </a>
          </p>
          <p className="text-sm">城市：广东佛山</p>
          <p className="text-sm">工作日 9:00 – 21:00</p>
        </div>
      </div>
    </footer>
  );
}
