const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5",
};

const features = [
  {
    title: "No Minimum Order",
    text: "Buy the number of boxes you'll actually use. Testing a new scent or a holiday edition? Order a small batch, see how it sells, and come back for more.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3v18M16.5 7.5c0-1.9-2-3-4.5-3s-4.5 1.2-4.5 3.2c0 4.8 9 2.6 9 7.4 0 2-2 3.4-4.5 3.4s-4.5-1.2-4.5-3.2" />
      </svg>
    ),
  },
  {
    title: "Made to Your Size",
    text: "We cut every box to your product, from a ring box that fits in your palm to large custom boxes for homeware. A snug fit means less filler, fewer breakages and smaller shipping bills.",
    icon: (
      <svg {...iconProps}>
        <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
        <path d="m3 8 9 5 9-5M12 13v8" />
      </svg>
    ),
  },
  {
    title: "You See It Before We Print It",
    text: "You'll get a free dieline and a digital proof with your artwork on the box. Change it as many times as you like. We only print after you say yes.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 14v-3a8 8 0 0 1 16 0v3" />
        <path d="M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2v-2ZM20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2v-2Z" />
      </svg>
    ),
  },
  {
    title: "At Your Door in 10–15 Days",
    text: "Once you approve the proof, your boxes reach you in 10–15 days. Shipping to the USA, UK and Australia is already in the price.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
        <circle cx="7" cy="17.5" r="1.8" />
        <circle cx="17.5" cy="17.5" r="1.8" />
      </svg>
    ),
  },
  {
    title: "Greener Options",
    text: "Prefer recyclable packaging? Kraft and recycled board carry a logo well and look good with a simple one-colour print.",
    icon: (
      <svg {...iconProps}>
        <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" />
        <path d="M5 19c3-4 6-6.5 9-8" />
      </svg>
    ),
  },
];

export default function StatsBar() {
  return (
    <section
      aria-labelledby="why-printy"
      className="border-b border-slate-200 bg-white px-5 py-14 md:px-8 md:py-16"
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
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF6A00]/10 text-[#FF6A00]">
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
