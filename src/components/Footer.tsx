export default function Footer() {
  return (
    <footer className="border-t border-[#a8c8f0]/14 bg-[#071327] py-12 text-[#9eb4d1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="focus-ring inline-flex items-center gap-2.5 rounded-lg text-lg font-semibold text-[#f4f7fc]"
            >
              <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="12" stroke="#e8c872" strokeWidth="1.6" />
                <ellipse cx="16" cy="16" rx="5.5" ry="12" stroke="#e8c872" strokeWidth="1.3" opacity="0.85" />
                <line x1="4" y1="16" x2="28" y2="16" stroke="#e8c872" strokeWidth="1.2" opacity="0.7" />
              </svg>
              <span className="font-display">AP Abroad Studies</span>
            </a>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#889fbe]">
              London · Toronto · New York · Sydney. Dedicated international university placement,
              scholarship strategy, and visa guidance.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#b5c7df]" aria-label="Footer navigation">
            <a href="#journey" className="hover:text-[#f0d388] transition-colors">
              Golden Pathway
            </a>
            <a href="#destinations" className="hover:text-[#f0d388] transition-colors">
              Destinations
            </a>
            <a href="#stories" className="hover:text-[#f0d388] transition-colors">
              Success Stories
            </a>
            <a href="#consultation" className="hover:text-[#f0d388] transition-colors">
              Consultation
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#a8c8f0]/10 pt-6 text-xs text-[#7f97b7] sm:flex-row">
          <p>© 2026 AP Abroad Studies. All rights reserved.</p>
          <p>advisors@apabroadstudies.com · +1 (800) 555-0194</p>
        </div>
      </div>
    </footer>
  );
}
