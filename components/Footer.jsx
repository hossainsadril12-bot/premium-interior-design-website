'use client';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1A1711] text-[#F8F5EF] selection:bg-[#D6B56D] selection:text-[#1A1711]">
      <div className="w-full mx-auto flex flex-col border-t border-[#F8F5EF]/10">

        {/* Top Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[450px]">

          {/* Left Column */}
          <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#F8F5EF]/10 flex items-center p-8 lg:p-12">
            <p className="text-[11px] sm:text-[12px] tracking-[0.15em] uppercase font-sans text-[#F8F5EF]/70 leading-[2.0] max-w-[220px]">
              STUDIO 12, CLERKENWELL<br />
              ROAD LONDON,<br />
              UNITED KINGDOM
            </p>
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#F8F5EF]/10 flex flex-col justify-between p-8 lg:p-12 relative">

            {/* Top items */}
            <div className="flex justify-between items-start text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-sans text-[#F8F5EF]/70 w-full">
              <span>INTERIOR</span>
              <span>ARCHITECTURE</span>
            </div>

            {/* Center large text */}
            <div className="flex flex-col items-center justify-center text-center space-y-3 lg:space-y-4 my-16 lg:my-0 flex-1">
              <a
                href="tel:+442079460892"
                className="text-[26px] sm:text-[36px] lg:text-[44px] font-sans font-medium tracking-wide text-[#F8F5EF] hover:text-[#D6B56D] transition-colors duration-300"
              >
                +44 20 7946 0892
              </a>
              <a
                href="mailto:hello@renova.studio"
                className="text-[26px] sm:text-[36px] lg:text-[44px] font-sans font-medium tracking-wide text-[#F8F5EF] hover:text-[#D6B56D] transition-colors duration-300"
              >
                hello@renova.studio
              </a>
            </div>

            {/* Bottom item */}
            <div className="text-center text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-sans text-[#F8F5EF]/70 w-full">
              CRAFTED INTERIOR SPACES
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-3 flex items-center p-8 lg:p-12 lg:justify-end">
            <p className="text-[11px] sm:text-[12px] tracking-[0.15em] uppercase font-sans text-[#F8F5EF]/70 leading-[2.0] text-left lg:text-right">
              2025 RENOVA.<br />
              ALL RIGHTS RESERVED.
            </p>
          </div>

        </div>

        {/* Bottom Massive Text */}
        <div className="w-full overflow-hidden flex flex-col items-center justify-center pt-10 pb-0 lg:pt-16">
          <h1 className="text-[22vw] lg:text-[23.5vw] leading-[0.75] font-sans font-semibold text-[#F8F5EF] tracking-[-0.03em] uppercase whitespace-nowrap select-none">
            VELORA
          </h1>
        </div>

      </div>
    </footer>
  );
}
