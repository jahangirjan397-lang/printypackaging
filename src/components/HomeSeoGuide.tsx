import Link from "next/link";
import ExpandableGuide from "@/components/ExpandableGuide";

// Long-form buyer guide for the home page (text from the SEO team).
const priceFactors = [
  ["Size and style", "Large custom boxes and complex styles, like magnetic or drawer boxes, use more board and handwork."],
  ["Material", "Paperboard and kraft usually cost less than corrugated or rigid board."],
  ["Print and finish", "A one-colour logo is cheapest. Full colour, inside printing, foil and embossing add cost."],
  ["Quantity", "The more you order, the lower the price per box."],
];

const boxStyles = [
  ["Mailer boxes", "/ecommerce-packaging/mailer-boxes", "Ecommerce orders, subscription boxes", "Corrugated, E-flute or B-flute"],
  ["Shipping boxes", "/ecommerce-packaging/shipping-boxes", "Heavier items and bulk orders", "Corrugated, B-flute or stronger"],
  ["Folding cartons", "/retail-packaging/folding-cartons", "Cosmetic boxes, supplements, retail shelves", "250–450 GSM paperboard"],
  ["Rigid boxes", "/luxury-packaging/rigid-boxes", "Premium custom boxes for jewelry, perfume, tech and gift sets", "1.5–2.5 mm grey board wrapped in printed paper"],
  ["Food boxes", "/food-packaging/food-packaging", "Bakeries, burger brands, takeaway", "Food-grade, grease-resistant paperboard"],
  ["Window and display boxes", "/retail-packaging/window-boxes", "Products customers want to see before buying", "Paperboard with a clear window, or corrugated displays"],
];

const h2 = "mt-12 text-2xl font-black tracking-tight text-[#07111F] sm:text-3xl";
const p = "mt-4 text-base leading-8 text-slate-700";
const ul = "mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-slate-700";
const a = "font-black text-[#D95500] underline-offset-4 hover:text-[#007C91] hover:underline";
const th = "border-b border-slate-200 bg-[#07111F] px-4 py-3 text-left text-sm font-black text-white";
const td = "border-b border-slate-200 px-4 py-3 align-top text-sm leading-6 text-slate-700";

export default function HomeSeoGuide() {
  return (
    <section
      aria-labelledby="custom-packaging-guide"
      className="bg-[#F7FAFC] px-4 py-16 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1520px]">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-[#FF6A00] md:text-sm">
          Buyer&apos;s guide
        </p>
        <h2
          id="custom-packaging-guide"
          className="mt-4 text-3xl font-black tracking-tight text-[#07111F] sm:text-4xl"
        >
          Custom Packaging Boxes with Logo for Small Businesses and Growing Brands
        </h2>

        <ExpandableGuide>
          <article>
            <p className={p}>
              Your box is the first thing a customer touches, long before they
              try what&apos;s inside. Printy Packaging is a print packaging and
              custom box company for small businesses, ecommerce stores and
              growing brands, from Shopify, Etsy and Amazon sellers to local
              bakeries. We make custom packaging boxes with your logo, and brands
              order our custom boxes in the USA, UK and Australia. Every box is
              made to your size and printed with your artwork, and there&apos;s
              no minimum order.
            </p>
            <p className={p}>
              Order 50 boxes to test a launch, or 5,000 for your busiest season.
              That&apos;s how custom packaging for small businesses should work.
              You&apos;ll get a free dieline, a digital proof and a price within
              10–15 minutes. Your boxes arrive within 10–15 days of approving the
              proof.
            </p>

            <h3 className={h2}>What Are Custom Packaging Boxes?</h3>
            <p className={p}>
              Custom packaging boxes are boxes made to your product&apos;s exact
              size and printed with your logo, brand colours and messaging. With
              stock boxes you take what&apos;s on the shelf. With a custom box you
              choose the style, material, size, print and finish. Most brands use
              them as{" "}
              <Link href="/ecommerce-packaging/mailer-boxes" className={a}>mailer boxes</Link>{" "}
              for online orders,{" "}
              <Link href="/retail-packaging/folding-cartons" className={a}>folding cartons</Link>{" "}
              for retail shelves or{" "}
              <Link href="/luxury-packaging/rigid-boxes" className={a}>rigid boxes</Link>{" "}
              for premium gifts.
            </p>

            <h3 className={h2}>How Much Do Custom Boxes Cost?</h3>
            <p className={p}>
              The price of custom packaging boxes depends on four things. Change
              any one of them and the price per box moves.
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[32rem] border-collapse">
                <thead>
                  <tr>
                    <th className={th}>What you choose</th>
                    <th className={th}>How it affects the price</th>
                  </tr>
                </thead>
                <tbody>
                  {priceFactors.map(([choice, effect]) => (
                    <tr key={choice}>
                      <td className={`${td} font-black text-[#07111F]`}>{choice}</td>
                      <td className={td}>{effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={p}>
              Looking for cheap custom boxes that still look good? Keep the print
              to one or two colours and skip special finishes. Ordering in bulk?
              Ask about custom boxes wholesale pricing for large runs. It&apos;s
              often simpler than searching for &quot;packaging boxes wholesale
              near me&quot;, because we deliver straight to your door. Whether you
              compare custom box manufacturers in the USA or overseas, look at
              the total cost delivered to your door, not just the price per box.
              A cheap unit price can grow fast once shipping is added. Shipping
              to the USA, UK and Australia is already included in every Printy
              quote.
            </p>

            <h3 className={h2}>
              Can You Order Custom Boxes with No Minimum Order Quantity (MOQ)?
            </h3>
            <p className={p}>
              Yes. Printy has no minimum order quantity, so you can order each
              design in the amount it actually sells. That&apos;s less common
              than it should be. Many box makers ask for 100 to 1,000 boxes per
              design, which is hard on a small business, and harder still if you
              sell five scents, flavours or sizes that each need their own box.
            </p>
            <p className={p}>No MOQ is especially useful when you&apos;re:</p>
            <ul className={ul}>
              <li>Testing a new product before you commit to a big run</li>
              <li>Launching a limited edition or holiday design</li>
              <li>Restocking a slower seller</li>
              <li>Making a few branded boxes for a retailer pitch or an influencer send-out</li>
            </ul>

            <h3 className={h2}>Which Custom Box Style Is Right for Your Product?</h3>
            <p className={p}>
              The best custom boxes start with how your product is sold. A box
              that ships through the post has a different job from one that sits
              on a shelf. These are the custom box solutions most brands choose:
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[36rem] border-collapse">
                <thead>
                  <tr>
                    <th className={th}>Box style</th>
                    <th className={th}>Best for</th>
                    <th className={th}>Typical material</th>
                  </tr>
                </thead>
                <tbody>
                  {boxStyles.map(([style, href, bestFor, material]) => (
                    <tr key={style}>
                      <td className={td}>
                        <Link href={href} className={a}>{style}</Link>
                      </td>
                      <td className={td}>{bestFor}</td>
                      <td className={td}>{material}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={p}>
              Still unsure which custom packaging boxes suit your product? Use the{" "}
              <a href="#box-finder" className={a}>box finder</a> on this page, or
              tell us about your product and we&apos;ll recommend a style.
            </p>

            <h3 className={h2}>Kraft vs White Board, Corrugated vs Paperboard</h3>
            <p className={p}>
              Material decides how strong your custom box is and how your print
              looks.
            </p>
            <ul className={ul}>
              <li>
                <strong>Corrugated board</strong> has a wavy fluted layer inside
                for strength. E-flute is about 1.5 mm thick and prints well, so it
                suits most mailer boxes. B-flute is about 3 mm and better for
                heavier products.
              </li>
              <li>
                <strong>Paperboard</strong> (SBS or folding boxboard) is a single
                smooth sheet. It gives the sharpest print and is the standard for
                retail cartons.
              </li>
              <li>
                <strong>Kraft</strong> is a natural brown board with an earthy,
                eco look. Because it&apos;s brown, inks print darker and less
                bright than on white. Bold, dark colours and simple logos work
                best on kraft.
              </li>
              <li>
                <strong>Rigid board</strong> is a thick grey board wrapped in
                printed paper. It holds its shape and feels premium in the hand.
              </li>
            </ul>
            <p className={p}>
              See every option side by side in our{" "}
              <Link href="/packaging-materials" className={a}>packaging materials guide</Link>.
            </p>

            <h3 className={h2}>
              Custom Box Printing: Why Colours Change and Which Finishes to Choose
            </h3>
            <p className={p}>
              The most common complaint about custom printed boxes is colour that
              doesn&apos;t match the screen. There are two reasons. Screens show
              colour in light (RGB), while printers use ink (CMYK). And boards,
              especially kraft and corrugated, absorb ink differently from paper.
              Print method matters too: short runs are usually printed digitally,
              while long runs are often printed offset, which holds brand colours
              more tightly.
            </p>
            <p className={p}>Here&apos;s how to get colours you&apos;re happy with:</p>
            <ul className={ul}>
              <li>Send your exact brand colour codes (CMYK or Pantone) with your artwork.</li>
              <li>Choose white board if bright or pale colours matter to your brand.</li>
              <li>
                Order a printed sample if an exact colour match is critical.
                It&apos;s the easiest way to check colour without searching for
                &quot;custom box printing near me&quot;.
              </li>
            </ul>
            <p className={p}>
              Once the base print is right,{" "}
              <Link href="/finishing-options" className={a}>finishes</Link> add the
              details customers notice: matte or gloss lamination, soft-touch
              coating, spot UV, foil stamping, embossing and debossing, inside
              printing and custom inserts.
            </p>

            <h3 className={h2}>How to Order Custom Boxes Online in Five Steps</h3>
            <p className={p}>
              Here&apos;s how to get custom boxes made without surprises. The same
              five steps work whether you create custom boxes for a brand-new
              product or reorder for one you already sell.
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-7 text-slate-700">
              <li>
                <strong>Measure your product:</strong> measure length, width and
                height, then add a few millimetres of room on each side. Box sizes
                are inside dimensions, so the product must fit inside them. Want
                to see the layout first? Our{" "}
                <Link href="/dieline-generator" className={a}>Dieline Generator</Link>{" "}
                draws a flat template for your dimensions.
              </li>
              <li>
                <strong>Pick a style and material:</strong> use the table above or
                ask our team. You can order custom box sizes to the millimetre, so
                you&apos;re never stuck with stock sizes.
              </li>
              <li>
                <strong>Send your details:</strong> share the size, quantity and
                artwork, and you&apos;ll get a price within 10–15 minutes.
              </li>
              <li>
                <strong>Check your proof carefully:</strong> check the logo size in
                millimetres against the dieline, not just on screen. A logo that
                looks right on a monitor can look much bigger or smaller on the
                real box.
              </li>
              <li>
                <strong>Approve, and your boxes are on their way:</strong> we only
                print after you approve, and your order arrives within 10–15 days.
              </li>
            </ol>

            <h3 className={h2}>Five Packaging Mistakes Small Businesses Make</h3>
            <p className={p}>
              When you make custom boxes for the first time, most problems come
              down to a few avoidable mistakes:
            </p>
            <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-slate-700">
              <li>Measuring the product with no clearance. The box ends up too tight to close. Leave a few millimetres of room.</li>
              <li>Judging the logo on screen only. Always check the proof&apos;s real measurements.</li>
              <li>Choosing a board that&apos;s too thin. A heavy candle or glass jar needs a B-flute or a fitted insert, not a thin card.</li>
              <li>Expecting bright colours on kraft. If your brand colour is pale or neon, go with white board.</li>
              <li>Over-ordering one design. With no minimum, there&apos;s no reason to store 1,000 boxes you&apos;ll use in two years.</li>
            </ol>

            <h3 className={h2}>Are Custom Boxes Eco-Friendly and Recyclable?</h3>
            <p className={p}>
              Custom packaging boxes made from kraft or recycled paperboard are
              widely recyclable, and the right size makes a big difference too. A
              box that fits your product snugly needs less filler, uses less board
              and costs less to ship. Our boxes also ship flat to save space in
              transit and in your stockroom. Ask for eco-friendly options when you
              request a quote.
            </p>

            <h3 className={h2}>
              Why Use One Custom Packaging Supplier for Boxes, Labels and Bags?
            </h3>
            <p className={p}>
              One supplier keeps the custom packaging across your whole brand
              consistent in colour, and you only manage one order, one proof and
              one delivery. Many brands juggle separate custom box suppliers,
              label printers and bag makers, and that&apos;s how brand colours
              drift. Printy handles your whole print packaging range, so it all
              matches:
            </p>
            <ul className={ul}>
              <li>Every custom box style, from mailers to rigid gift boxes</li>
              <li>
                <Link href="/retail-packaging/labels-stickers" className={a}>Labels and stickers</Link>{" "}
                for jars, bottles and mailers
              </li>
              <li>
                Branded{" "}
                <Link href="/food-packaging/butter-paper" className={a}>butter paper</Link>{" "}
                and food wraps
              </li>
              <li>
                Printed{" "}
                <Link href="/retail-packaging/paper-bags" className={a}>paper bags</Link>
              </li>
              <li>
                <Link href="/apparel-packaging/hang-tags" className={a}>Hang tags</Link>{" "}
                and{" "}
                <Link href="/custom-printing/thank-you-cards" className={a}>thank-you cards</Link>
              </li>
            </ul>
          </article>
        </ExpandableGuide>
      </div>
    </section>
  );
}
