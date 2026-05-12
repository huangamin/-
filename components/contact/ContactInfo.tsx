const infos = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "电话",
    value: "19800370192",
    href: "tel:19800370192",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "地址",
    value: "广东省佛山市",
    href: undefined,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "服务时间",
    value: "工作日 9:00 – 21:00",
    href: undefined,
  },
];

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand">
          随时联系我们
        </span>
        <h2 className="text-4xl font-black text-neutral-950">
          有问题？打过来。
        </h2>
        <p className="text-neutral-500 leading-relaxed">
          无论是想了解课程、预约诊断，还是有任何疑问，直接打电话是最快的方式。
        </p>
      </div>

      <div className="flex flex-col gap-4 mt-4">
        {infos.map((info) => (
          <div key={info.label} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-brand-muted flex items-center justify-center flex-shrink-0 text-brand">
              {info.icon}
            </div>
            <div>
              <p className="text-xs text-neutral-400 font-medium">{info.label}</p>
              {info.href ? (
                <a
                  href={info.href}
                  className="text-neutral-900 font-semibold hover:text-brand transition-colors"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-neutral-900 font-semibold">{info.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
