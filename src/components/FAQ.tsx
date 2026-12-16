import Link from "next/link";

// Home page FAQ (text from the SEO team). The same answers go into the
// FAQPage schema below, so keep both in this one list.
const faqs = [
  {
    q: "Is there a minimum order for custom boxes?",
    a: "No, there's no minimum order. You can order custom boxes in whatever quantity suits you, which makes it easy to test a new product or try a seasonal design without tying up cash in stock.",
  },
  {
    q: "How much do custom boxes cost?",
    a: "It depends on the box size, the material, how you want it printed and how many you order. The more you order, the less each box costs. Send us your details and you'll have an exact price within 10–15 minutes.",
  },
  {
    q: "How long does it take to get custom boxes?",
    a: "Your boxes arrive within 10–15 days of approving your proof. That covers everything: printing, finishing, checking and delivery. Need custom boxes for a launch date? Tell us your deadline when you ask for a quote and we'll confirm whether we can meet it.",
  },
  {
    q: "Do you ship custom boxes to my country?",
    a: "Yes. Shipping is included on orders to the USA, UK and Australia, so you don't need to hunt for \"custom boxes near me\". We deliver to your door. We also ship to Canada, Europe, the UAE and elsewhere, and quote the shipping with your order.",
  },
  {
    q: "How do I measure for a custom box?",
    a: "Measure your product's length, width and height, then add a few millimetres to each side. Give us those inside measurements and we'll build the custom box and its dieline around them.",
  },
  {
    q: "What's the difference between a mailer box and a shipping box?",
    a: "A mailer box is a self-locking, gift-style box designed to be opened by the customer. A shipping box is a plain-style carton, often stronger, used for heavier or bulk items. For most ecommerce packaging, the choice comes down to these two styles.",
  },
  {
    q: "Can I see a sample before I order?",
    a: "Yes. Every order comes with a free digital proof showing your design on the box. If you'd like something in your hands first, you can order a plain sample in your size or a printed sample with your artwork.",
  },
  {
    q: "What file format should my artwork be in?",
    a: "Vector files work best: AI, PDF or EPS, with fonts outlined and 3 mm (1/8 inch) of bleed. If you only have a logo file, that's fine. Our designers will set it up on the dieline for you.",
  },
  {
    q: "Do you offer eco-friendly packaging?",
    a: "Yes. Kraft and recycled board are both available and recyclable. Just mention it when you ask for a quote and we'll suggest the best option for your product.",
  },
  {
    q: "What if my order arrives with a mistake?",
    a: "If we made a printing or production error, we'll fix it. Send us a few photos and we'll take it from there.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FAQ() {
  return (
    <section id="faq" className="bg-white px-4 py-16 sm:px-5 md:px-8 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#FF6A00] md:text-sm">
            FAQ
          </p>

          <h2 className="mt-4 text-3xl font-black leading-tight text-[#07111F] sm:text-4xl md:text-5xl">
            Custom Box Questions, Answered
          </h2>

          <div className="mt-7 rounded-3xl bg-[#F7FAFC] p-5 shadow-sm">
            <p className="text-sm font-black text-[#07111F]">
              Still have a question?
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Send us your product, size and quantity and you&apos;ll have an
              answer and a price within 10–15 minutes.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href="#quote"
                className="inline-flex rounded-full bg-[#07111F] px-5 py-3 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-[#FF6A00]"
              >
                Get My Free Quote
              </a>
              <Link
                href="/faq"
                prefetch={false}
                className="text-sm font-black text-[#D95500] transition hover:text-[#007C91]"
              >
                See all FAQs →
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((item, index) => (
            <details
              key={item.q}
              className="group rounded-[1.4rem] border border-slate-200 bg-[#F7FAFC] p-5 shadow-sm transition duration-300 open:bg-white open:shadow-xl md:p-6"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5">
                <h3 className="text-base font-black leading-7 text-[#07111F] md:text-lg">
                  {item.q}
                </h3>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF6A00] text-lg font-black leading-none text-[#07111F] transition group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
