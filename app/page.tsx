export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">
          Document Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
          Turn Static PDFs into{" "}
          <span className="text-[#58a6ff]">Interactive Experiences</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto">
          Embed quizzes, mini-games, and interactive forms directly into your PDFs.
          Upload, drag-and-drop widgets, and download — no coding required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-2">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $29/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#8b949e] mt-2">
          <li>✓ Drag-and-drop editor</li>
          <li>✓ Quiz &amp; game widgets</li>
          <li>✓ Works in modern PDF viewers</li>
          <li>✓ Instant download</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center gap-6">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="w-full max-w-sm border border-[#30363d] rounded-2xl p-8 flex flex-col gap-5 bg-[#161b22]">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">Pro Plan</span>
            <div className="flex items-end gap-2">
              <span className="text-5xl font-bold text-white">$29</span>
              <span className="text-[#8b949e] mb-1">/month</span>
            </div>
            <p className="text-sm text-[#8b949e]">Everything you need to create engaging interactive PDFs.</p>
          </div>
          <ul className="flex flex-col gap-3 text-sm text-[#c9d1d9]">
            <li>✓ Unlimited PDF uploads</li>
            <li>✓ All widget types (quiz, game, form)</li>
            <li>✓ Visual drag-and-drop editor</li>
            <li>✓ PDF-lib powered embedding</li>
            <li>✓ Priority email support</li>
            <li>✓ Cancel anytime</li>
          </ul>
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors text-center text-base"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which PDF viewers support the interactive elements?</h3>
            <p className="text-sm text-[#8b949e]">Adobe Acrobat Reader and most Chromium-based PDF viewers support embedded JavaScript. We clearly indicate compatibility for each widget type in the editor.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Do I need coding skills to use this?</h3>
            <p className="text-sm text-[#8b949e]">No. The visual drag-and-drop editor handles everything. Choose a widget, place it on your PDF page, configure options with simple forms, and download.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription at any time?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pt-4 border-t border-[#21262d]">
        &copy; {new Date().getFullYear()} PDF Interactive Media. All rights reserved.
      </footer>
    </main>
  );
}
