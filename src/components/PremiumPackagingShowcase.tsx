import Image from "next/image";
import Link from "next/link";

const confidenceVisuals = [
  {
    eyebrow: "Free Proof",
    title: "A Real Proof Before Printing",
    description:
      "We send you a flat dieline and a 3D mock-up with your artwork on the actual box. Check the size, the colours and where your logo sits. If something's off, we fix it. Proofs are free, every time.",
    image: "/images/home/home-trust-production-v3.webp",
    alt: "Printy Packaging boxes, bags and labels arranged for proof review",
    href: "/design-services",
    linkText: "How our proofing works",
  },
  {
    eyebrow: "Materials Guide",
    title: "Materials and Finishes, Without the Jargon",
    description:
      "Kraft or white board? Matte or gloss? Is soft-touch worth it? Our materials guide shows you what each option looks like and which products it suits best.",
    image: "/images/home/home-materials-finishes-v3.webp",
    alt: "Packaging materials and finishing samples by Printy Packaging",
    href: "/packaging-materials",
    linkText: "Compare materials",
  },
  {
    eyebrow: "Sample Kit",
    title: "Order a Sample First",
    description:
      "Sometimes you just need to hold the box. Order a plain sample in your exact size, or a printed one with your design, and check the fit before you commit to more.",
    image: "/images/home/home-sample-kit-v3.webp",
    alt: "Packaging material and print samples arranged for production review",
    href: "/sample-kit",
    linkText: "Get a sample kit",
  },
];

export default function PremiumPackagingShowcase() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 md:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1520px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-black leading-tight tracking-tight text-[#07111F] sm:text-4xl lg:text-5xl">
            See and Feel Your Packaging Before You Order
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
            Buying packaging online from a company you&apos;ve never used is a
            leap of faith. We&apos;d rather you didn&apos;t have to take it, so
            here&apos;s how you can check our quality packaging boxes before
            paying for a full run.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {confidenceVisuals.map((item, index) => (
            <article
              key={item.title}
              className={`group flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-[#FFFDF9] shadow-[0_16px_50px_rgba(7,17,31,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_75px_rgba(7,17,31,0.13)] ${
                index === confidenceVisuals.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <Link
                href={item.href}
                prefetch={false}
                aria-label={item.linkText}
                className={`relative block overflow-hidden bg-[#FFFDF9] ${
                  index === confidenceVisuals.length - 1 ? "aspect-[4/3] sm:aspect-[16/7] lg:aspect-[4/3]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#07111F] shadow-sm backdrop-blur">
                  {item.eyebrow}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-black leading-snug text-[#07111F] lg:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="mt-auto inline-flex pt-5 font-black text-[#D95500] transition hover:text-[#007C91]"
                >
                  {item.linkText} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
