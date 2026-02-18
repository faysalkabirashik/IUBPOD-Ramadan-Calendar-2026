import { RamadanCalendar } from "./components/RamadanCalendar";
import { RamadanCalendarMobile } from "./components/RamadanCalendarMobile";
import { useState, useRef, useEffect } from "react";

export default function App() {
  const [isMobile, setIsMobile] = useState(false);
  const desktopCalendarRef = useRef<{ downloadPNG: () => void }>(null);
  const mobileCalendarRef = useRef<{ downloadPNG: () => void }>(null);

  useEffect(() => {
    // Check if viewport is mobile on initial load
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // const handleDownload = () => {
  //   if (isMobile) {
  //     mobileCalendarRef.current?.downloadPNG();
  //   } else {
  //     desktopCalendarRef.current?.downloadPNG();
  //   }
  // };
  const handleDownload = () => {
  desktopCalendarRef.current?.downloadPNG();
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-24">
      {/* Simple Styled Header */}
      <div className="w-full bg-gradient-to-r from-[#7B3E9D] to-[#9B4EBD] shadow-md py-5">
        <div className="text-center px-4">
          <h1 className="text-2xl md:text-3xl text-white mb-1.5" style={{ fontFamily: "'Noto Serif Bengali', serif", fontWeight: 700 }}>
            Ramadan Calendar 2026
          </h1>
          <p className="text-sm md:text-base text-white/90" style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}>
            IUB Pathfinders of Deen
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 py-8">{/* Calendar content continues */}

        {/* Calendar Display - Responsive */}
        <div className="flex justify-center w-full px-4">
{/* Desktop version - always rendered (hidden visually on mobile) */}
<div className="absolute -left-[9999px] lg:static lg:block">
  <RamadanCalendar ref={desktopCalendarRef} />
</div>

{/* Mobile version - visible only on mobile */}
<div className="block lg:hidden">
  <RamadanCalendarMobile ref={mobileCalendarRef} />
</div>

        </div>
      </div>

      {/* Fixed Footer with Download Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          {/* Left side - Info text */}
          <div className="flex items-center gap-2">
            <span className="text-xs md:text-sm text-gray-600 hidden sm:block" style={{ fontFamily: "'Noto Sans Bengali', sans-serif", fontWeight: 500 }}>
              Ramadan Calendar 2026 - Ready for Print
            </span>
          </div>

          {/* Right side - Download Button */}
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 md:gap-2 px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-r from-[#7B3E9D] to-[#9B4EBD] text-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base ml-auto"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif", fontWeight: 700 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="md:w-5 md:h-5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span className="hidden sm:inline">ডাউনলোড PNG ফাইল</span>
            <span className="sm:hidden">ডাউনলোড</span>
          </button>
        </div>
      </div>
    </div>
  );
}
