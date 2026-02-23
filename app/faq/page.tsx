export default function FAQPage() {
  const faqs = [
    {
      q: "How fast will I feel results?",
      a: "Some people notice changes quickly, others take a bit longer. Consistency usually matters more than speed.",
    },
    {
      q: "Can I take this with coffee?",
      a: "Yes. Unless your routine is sensitive, it generally fits well with normal morning habits.",
    },
    {
      q: "Do you ship internationally?",
      a: "For now, assume yes (placeholder). Later you can plug in real shipping zones and restrictions.",
    },
    {
      q: "Is it safe to use daily?",
      a: "For most people it’s fine, but always follow the label instructions. (Placeholder copy for design.)",
    },
    {
      q: "Can I cancel my order after checkout?",
      a: "If the order hasn’t been processed yet, usually yes. Once shipped, it becomes a return flow.",
    },
    {
      q: "Why does the color look different on my screen?",
      a: "Screens calibrate differently. Lighting + display profiles can change how colors appear.",
    },
  ];

  return (
    <div className="pt-40 sm:pt-40 py-16 sm:py-24">
      <div
        className="
          mx-auto max-w-7xl
          px-4
          sm:px-5
          md:px-10
          lg:px-[40px]
          xl:px-20
          2xl:px-[80px]
        "
      >
        {/* Card */}
        <div className="border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03] p-0 sm:p-12 lg:p-0">
          {/* Header */}
          <div className="max-w-3xl">
            <h1 className="[font-family:var(--font-jost)] text-4xl font-semibold tracking-tight text-[#000000] sm:text-4xl lg:text-5xl">
              Frequently asked questions
            </h1>

            <p className="[font-family:var(--font-quicksand)] mt-6 text-base leading-7 text-black sm:text-[16px] [line-height:1.6]">
              Have a different question and can’t find the answer you’re looking for? Reach out to our support team by{" "}
              <a href="#" className="font-semibold text-[#0F6D40] hover:text-[#074628]">
                sending us an email
              </a>{" "}
              and we’ll get back to you as soon as we can.
            </p>
          </div>

          {/* FAQ grid */}
          <dl className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {faqs.map((item) => (
              <div key={item.q}>
                <dt className="[font-family:var(--font-quicksand)] text-base font-semibold leading-7 text-black [line-height:1.6]">
                  {item.q}
                </dt>
                <dd className="[font-family:var(--font-quicksand)] mt-4 text-sm leading-7 text-black sm:text-base [line-height:1.6]">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
