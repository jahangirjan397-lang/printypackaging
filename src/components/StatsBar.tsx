// Two-tone icons on a 32x32 grid: navy lines, orange for the part that
// carries the meaning of each point.
const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-9 w-9",
};
const accent = { stroke: "#FF6A00", strokeWidth: 2.1 };

const features = [
  {
    title: "No Minimum Order",
    text: "Buy the number of boxes you'll actually use. Testing a new scent or a holiday edition? Order a small batch, see how it sells, and come back for more.",
    icon: (
      <svg {...iconProps}>
        {/* one single box, marked "1" */}
        <path d="M4 11.5 7.5 5h17l3.5 6.5V25a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" fill="#fff" />
        <path d="M4 11.5h24M16 5v6.5" />
        <path d="m13.8 17 2.6-1.8V23M13.6 23h5.4" {...accent} />
      </svg>
    ),
  },
  {
    title: "Made to Your Size",
    text: "We cut every box to your product, from a ring box that fits in your palm to large custom boxes for homeware. A snug fit means less filler, fewer breakages and smaller shipping bills.",
    icon: (
      <svg {...iconProps}>
        {/* box with width and height measured */}
        <path d="M10 7.5 19.5 4 29 7.5v11L19.5 22 10 18.5Z" fill="#fff" />
        <path d="m10 7.5 9.5 3.5L29 7.5M19.5 11v11" />
        <path d="M4.5 7.5v11M2.7 9.3l1.8-1.8 1.8 1.8M2.7 16.7l1.8 1.8 1.8-1.8" {...accent} />
        <path d="M10 27.5h19M11.8 25.7 10 27.5l1.8 1.8M27.2 25.7l1.8 1.8-1.8 1.8" {...accent} />
      </svg>
    ),
  },
  {
    title: "You See It Before We Print It",
    text: "You'll get a free dieline and a digital proof with your artwork on the box. Change it as many times as you like. We only print after you say yes.",
    icon: (
      <svg {...iconProps}>
        {/* proof sheet with an eye on it */}
        <path d="M24.5 13V9L19 3.5H7a2 2 0 0 0-2 2v21a2 2 0 0 0 2 2h6" fill="#fff" />
        <path d="M18.5 3.5V9h6M9 11h5M9 15.5h4" />
        <path d="M12.5 22.5c2.3-3.5 5.2-5.2 8.5-5.2s6.2 1.7 8.5 5.2c-2.3 3.5-5.2 5.2-8.5 5.2s-6.2-1.7-8.5-5.2Z" fill="#fff" {...accent} />
        <circle cx="21" cy="22.5" r="2" {...accent} />
      </svg>
    ),
  },
  {
    title: "At Your Door in 10–15 Days",
    text: "Once you approve the proof, your boxes reach you in 10–15 days. Shipping to the USA, UK and Australia is already in the price.",
    icon: (
      <svg {...iconProps}>
        {/* delivery truck with a clock */}
        <path d="M12 8h7v16h-7.2M6.2 24H3v-8" />
        <path d="M19 13h5l5 5.5V24h-2.2M21.2 24H19" fill="#fff" />
        <circle cx="9" cy="24.5" r="2.8" fill="#fff" />
        <circle cx="24" cy="24.5" r="2.8" fill="#fff" />
        <circle cx="8" cy="8.5" r="5.5" fill="#fff" {...accent} />
        <path d="M8 5.5v3l2 1.3" {...accent} />
      </svg>
    ),
  },
  {
    title: "Greener Options",
    text: "Prefer recyclable packaging? Kraft and recycled board carry a logo well and look good with a simple one-colour print.",
    icon: (
      <svg {...iconProps}>
        {/* recycling arrows around a leaf */}
        <path d="M27.5 13A12 12 0 0 0 5.8 9.5M5.5 4.5v5.2h5.2" />
        <path d="M4.5 19a12 12 0 0 0 21.7 3.5M26.5 27.5v-5.2h-5.2" />
        <path d="M11.5 20.5c-1.5-6 2.5-9.5 9.5-9.5.5 7-3 11-9.5 9.5Z" fill="#fff" {...accent} />
        <path d="m10.5 21.5 5.5-5.5" {...accent} />
      </svg>
    ),
  },
];

export default function StatsBar() {
  return (
    <section
      aria-labelledby="why-printy"
      className="border-b border-slate-200 bg-white px-5 py-10 md:px-8 md:py-12"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1520px]">
        <h2
          id="why-printy"
          className="text-center text-3xl font-black tracking-tight text-[#07111F] sm:text-4xl"
        >
          Why Brands Order Custom Boxes from Printy
        </h2>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((item) => (
            <li
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-[#F7FAFC] p-6"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FFD9BF] bg-gradient-to-br from-[#FFF4EC] to-[#E6F9FC] text-[#07111F]">
                {item.icon}
              </span>
              <h3 className="mt-4 text-lg font-black leading-snug text-[#07111F]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
