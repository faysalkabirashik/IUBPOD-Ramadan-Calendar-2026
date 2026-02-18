// const logo = "/logo.png";
const logo = import.meta.env.BASE_URL + "logo.png";

import { useRef, forwardRef, useImperativeHandle } from "react";

const firstAshra = [
  { ramadan: "০১", date: "১৯ ফেব্রুয়ারি", sehri: "৫:১২", iftar: "৫:৫৮" },
  { ramadan: "০২", date: "২০ ফেব্রুয়ারি", sehri: "৫:১১", iftar: "৫:৫৮" },
  { ramadan: "০৩", date: "২১ ফেব্রুয়ারি", sehri: "৫:১১", iftar: "৫:৫৯" },
  { ramadan: "০৪", date: "২২ ফেব্রুয়ারি", sehri: "৫:১০", iftar: "৫:৫৯" },
  { ramadan: "০৫", date: "২৩ ফেব্রুয়ারি", sehri: "৫:০৯", iftar: "৬:০০" },
  { ramadan: "০৬", date: "২৪ ফেব্রুয়ারি", sehri: "৫:০৮", iftar: "৬:০০" },
  { ramadan: "০৭", date: "২৫ ফেব্রুয়ারি", sehri: "৫:০৮", iftar: "৬:০১" },
  { ramadan: "০৮", date: "২৬ ফেব্রুয়ারি", sehri: "৫:০৭", iftar: "৬:০১" },
  { ramadan: "০৯", date: "২৭ ফেব্রুয়ারি", sehri: "৫:০৬", iftar: "৬:০২" },
  { ramadan: "১০", date: "২৮ ফেব্রুয়ারি", sehri: "৫:০৫", iftar: "৬:০২" },
];

const secondAshra = [
  { ramadan: "১১", date: "০১ মার্চ", sehri: "৫:০৫", iftar: "৬:০৩" },
  { ramadan: "১২", date: "০২ মার্চ", sehri: "৫:০৪", iftar: "৬:০৩" },
  { ramadan: "১৩", date: "০৩ মার্চ", sehri: "৫:০৩", iftar: "৬:০৪" },
  { ramadan: "১৪", date: "০৪ মার্চ", sehri: "৫:০২", iftar: "৬:০৪" },
  { ramadan: "১৫", date: "০৫ মার্চ", sehri: "৫:০১", iftar: "৬:০৫" },
  { ramadan: "১৬", date: "০৬ মার্চ", sehri: "৫:০০", iftar: "৬:০৫" },
  { ramadan: "১৭", date: "০৭ মার্চ", sehri: "৪:৫৯", iftar: "৬:০৬" },
  { ramadan: "১৮", date: "০৮ মার্চ", sehri: "৪:৫৮", iftar: "৬:০৬" },
  { ramadan: "১৯", date: "০৯ মার্চ", sehri: "৪:৫৭", iftar: "৬:০৭" },
  { ramadan: "২০", date: "১০ মার্চ", sehri: "৪:৫৭", iftar: "৬:০৭" },
];

const thirdAshra = [
  { ramadan: "২১", date: "১১ মার্চ", sehri: "৪:৫৬", iftar: "৬:০৭" },
  { ramadan: "২২", date: "১২ মার্চ", sehri: "৪:৫৫", iftar: "৬:০৮" },
  { ramadan: "২৩", date: "১৩ মার্চ", sehri: "৪:৫৪", iftar: "৬:০৮" },
  { ramadan: "২৪", date: "১৪ মার্চ", sehri: "৪:৫৩", iftar: "৬:০৯" },
  { ramadan: "২৫", date: "১৫ মার্চ", sehri: "৪:৫২", iftar: "৬:০৯" },
  { ramadan: "২৬", date: "১৬ মার্চ", sehri: "৪:৫১", iftar: "৬:১০" },
  { ramadan: "২৭", date: "১৭ মার্চ", sehri: "৪:৫০", iftar: "৬:১০" },
  { ramadan: "২৮", date: "১৮ মার্চ", sehri: "৪:৪৯", iftar: "৬:১০" },
  { ramadan: "২৯", date: "১৯ মার্চ", sehri: "৪:৪৮", iftar: "৬:১১" },
  { ramadan: "৩০", date: "২০ মার্চ", sehri: "৪:৪৭", iftar: "৬:১১" },
];

// Islamic Lantern Component
const IslamicLantern = ({ className = "", delay = "0s" }: { className?: string; delay?: string }) => (
  <div className={`${className}`} style={{ animation: `swing 3s ease-in-out infinite`, animationDelay: delay }}>
    <svg viewBox="0 0 80 120" className="w-full h-full drop-shadow-lg">
      {/* Hanging chain */}
      <line x1="40" y1="0" x2="40" y2="15" stroke="#D4A33D" strokeWidth="2" />
      
      {/* Top cap */}
      <circle cx="40" cy="15" r="5" fill="#D4A33D" />
      
      {/* Lantern body */}
      <path
        d="M 30 20 Q 25 25, 25 35 L 25 65 Q 25 75, 30 80 L 50 80 Q 55 75, 55 65 L 55 35 Q 55 25, 50 20 Z"
        fill="#7B3E9D"
        stroke="#D4A33D"
        strokeWidth="2"
      />
      
      {/* Inner glow */}
      <ellipse cx="40" cy="50" rx="10" ry="15" fill="#FFD700" opacity="0.6" />
      
      {/* Decorative lines */}
      <line x1="25" y1="40" x2="55" y2="40" stroke="#D4A33D" strokeWidth="1" />
      <line x1="25" y1="60" x2="55" y2="60" stroke="#D4A33D" strokeWidth="1" />
      
      {/* Bottom ornament */}
      <circle cx="40" cy="82" r="3" fill="#D4A33D" />
      <path d="M 40 85 L 37 95 L 40 93 L 43 95 Z" fill="#D4A33D" />
    </svg>
  </div>
);

export const RamadanCalendar = forwardRef<{ downloadPNG: () => void }>((_props, ref) => {
  const calendarRef = useRef<HTMLDivElement>(null);

  const downloadPNG = async () => {
    if (!calendarRef.current) return;

    try {
      const html2canvas = (await import('html2canvas')).default;
      
      const canvas = await html2canvas(calendarRef.current, {
        scale: 3,
        backgroundColor: '#F5EFE0',
        logging: false,
        useCORS: true,
        allowTaint: true,
        imageTimeout: 0,
      });

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = 'IUBPOD_Ramadan_Calender_26.png';
          link.href = url;
          link.click();
          URL.revokeObjectURL(url);
        }
      }, 'image/png');
    } catch (error) {
      console.error('Error generating PNG:', error);
      alert('Error generating PNG. Please try again.');
    }
  };

  useImperativeHandle(ref, () => ({
    downloadPNG
  }));

  return (
    <div className="flex flex-col items-center">
      <style>
        {`
          @keyframes swing {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
          }
        `}
      </style>
      
      <div 
        ref={calendarRef}
        className="w-[1200px] relative bg-gradient-to-b from-[#F5EFE0] via-[#FAF6ED] to-[#F5EFE0] overflow-hidden" 
        style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
      >
        {/* Islamic Pattern Background */}
        <div className="absolute inset-0 opacity-[0.04]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="islamic-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M60 20 L70 45 L95 45 L75 60 L85 85 L60 70 L35 85 L45 60 L25 45 L50 45 Z" fill="#7B3E9D" />
                <circle cx="60" cy="60" r="8" fill="none" stroke="#D4A33D" strokeWidth="1.5" />
                <path d="M30 30 L30 90 M90 30 L90 90 M30 30 L90 30 M30 90 L90 90" stroke="#7B3E9D" strokeWidth="0.8" opacity="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
          </svg>
        </div>

        {/* Hanging Lanterns */}
        <IslamicLantern className="absolute left-[80px] top-0 w-[60px] h-[90px]" delay="0s" />
        <IslamicLantern className="absolute left-[200px] top-0 w-[50px] h-[75px]" delay="0.5s" />
        <IslamicLantern className="absolute right-[200px] top-0 w-[50px] h-[75px]" delay="1s" />
        <IslamicLantern className="absolute right-[80px] top-0 w-[60px] h-[90px]" delay="0.3s" />

        {/* Mosque Silhouettes - Left */}
        <div className="absolute left-0 bottom-[50px] w-[250px] h-[300px] opacity-15">
          <svg viewBox="0 0 250 300" className="w-full h-full">
            <ellipse cx="125" cy="150" rx="60" ry="45" fill="#7B3E9D" />
            <circle cx="125" cy="130" r="10" fill="#7B3E9D" />
            <rect x="118" y="118" width="14" height="20" fill="#7B3E9D" />
            <circle cx="125" cy="115" r="5" fill="#7B3E9D" />
            <rect x="60" y="170" width="18" height="130" fill="#7B3E9D" />
            <ellipse cx="69" cy="165" rx="14" ry="10" fill="#7B3E9D" />
            <circle cx="69" cy="158" r="5" fill="#7B3E9D" />
            <rect x="172" y="170" width="18" height="130" fill="#7B3E9D" />
            <ellipse cx="181" cy="165" rx="14" ry="10" fill="#7B3E9D" />
            <circle cx="181" cy="158" r="5" fill="#7B3E9D" />
          </svg>
        </div>

        {/* Mosque Silhouettes - Right */}
        <div className="absolute right-0 bottom-[50px] w-[250px] h-[300px] opacity-15">
          <svg viewBox="0 0 250 300" className="w-full h-full">
            <ellipse cx="125" cy="150" rx="60" ry="45" fill="#7B3E9D" />
            <circle cx="125" cy="130" r="10" fill="#7B3E9D" />
            <rect x="118" y="118" width="14" height="20" fill="#7B3E9D" />
            <circle cx="125" cy="115" r="5" fill="#7B3E9D" />
            <rect x="60" y="170" width="18" height="130" fill="#7B3E9D" />
            <ellipse cx="69" cy="165" rx="14" ry="10" fill="#7B3E9D" />
            <circle cx="69" cy="158" r="5" fill="#7B3E9D" />
            <rect x="172" y="170" width="18" height="130" fill="#7B3E9D" />
            <ellipse cx="181" cy="165" rx="14" ry="10" fill="#7B3E9D" />
            <circle cx="181" cy="158" r="5" fill="#7B3E9D" />
          </svg>
        </div>

        {/* Decorative corner crescents */}
        <div className="absolute top-[120px] left-[20px] opacity-20">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <path d="M 40 10 Q 28 40, 40 70 Q 55 65, 60 40 Q 55 15, 40 10 Z" fill="#D4A33D" />
            <circle cx="50" cy="28" r="5" fill="#F5EFE0" />
          </svg>
        </div>
        <div className="absolute top-[120px] right-[20px] opacity-20 transform scale-x-[-1]">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <path d="M 40 10 Q 28 40, 40 70 Q 55 65, 60 40 Q 55 15, 40 10 Z" fill="#D4A33D" />
            <circle cx="50" cy="28" r="5" fill="#F5EFE0" />
          </svg>
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col items-center px-16 py-8">
          {/* Transparent Logo */}
          <div className="mb-2">
            <img 
              src={logo} 
              alt="IUB Pathfinders of Deen" 
              className="h-[90px] w-auto"
            />
          </div>

          {/* Organization Name Header */}
          <h2 
            className="text-[26px] mb-1.5 text-center text-[#7B3E9D]" 
            style={{ fontFamily: "'Noto Serif Bengali', serif", fontWeight: 700, letterSpacing: '0.5px' }}
          >
            IUB Pathfinders of Deen
          </h2>

          {/* Main Title */}
          <h1 
            className="text-[28px] mb-1 text-center text-[#5B2C6F] leading-tight" 
            style={{ fontFamily: "'Noto Serif Bengali', serif", fontWeight: 700 }}
          >
            পবিত্র মাহে রমযান ১৪৪৭ হিজরী, ২০২৬ খ্রিস্টাব্দ
          </h1>

          {/* Subtitle */}
          <h3 className="text-[22px] text-[#7B3E9D] mb-1.5" style={{ fontWeight: 700 }}>
            সাহরী ও ইফতারের সময়সূচি - ঢাকা জেলা
          </h3>

          {/* Decorative Divider with Stars */}
          <div className="flex items-center gap-2 my-3">
            <div className="w-[60px] h-[2px] bg-gradient-to-r from-transparent via-[#D4A33D] to-[#D4A33D]"></div>
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M12 2 L14 9 L21 9 L15.5 13 L17.5 20 L12 16 L6.5 20 L8.5 13 L3 9 L10 9 Z" fill="#D4A33D" />
              <circle cx="12" cy="12" r="3" fill="#7B3E9D" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="8" fill="none" stroke="#D4A33D" strokeWidth="1.5" />
              <circle cx="10" cy="10" r="3" fill="#D4A33D" />
            </svg>
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M12 2 L14 9 L21 9 L15.5 13 L17.5 20 L12 16 L6.5 20 L8.5 13 L3 9 L10 9 Z" fill="#D4A33D" />
              <circle cx="12" cy="12" r="3" fill="#7B3E9D" />
            </svg>
            <div className="w-[60px] h-[2px] bg-gradient-to-l from-transparent via-[#D4A33D] to-[#D4A33D]"></div>
          </div>

          {/* Three Tables Side by Side */}
          <div className="grid grid-cols-3 gap-5 w-full mt-2 mb-5">
            {/* First Ashra */}
            <div className="flex flex-col">
              <div className="bg-gradient-to-r from-[#D4A33D] to-[#E6B84D] text-white text-center py-3 rounded-t-xl shadow-lg" style={{ fontWeight: 700 }}>
                <div className="text-[19px]">প্রথম দশক</div>
                <div className="text-[13px]" style={{ fontWeight: 500 }}>রহমতের দশক</div>
              </div>
              <div className="border-[3px] border-[#7B3E9D] rounded-b-xl overflow-hidden bg-white shadow-xl">
                <div className="grid grid-cols-3 bg-[#7B3E9D] text-white text-center py-2.5 text-[15px]" style={{ fontWeight: 700 }}>
                  <div>রমযান</div>
                  <div>সাহরী</div>
                  <div>ইফতার</div>
                </div>
                {firstAshra.map((row, index) => (
                  <div
                    key={index}
                    className={`grid grid-cols-3 text-center py-2.5 border-t border-[#E8D5F0] text-[15px] ${
                      index % 2 === 0 ? "bg-[#FDFBF7]" : "bg-[#F9F6F0]"
                    }`}
                    style={{ fontWeight: 600 }}
                  >
                    <div className="text-[#7B3E9D]">{row.ramadan}</div>
                    <div className="text-[#2C3E50]">{row.sehri}</div>
                    <div className="text-[#D4A33D]" style={{ fontWeight: 700 }}>{row.iftar}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Second Ashra */}
            <div className="flex flex-col">
              <div className="bg-gradient-to-r from-[#7B3E9D] to-[#9B4EBD] text-white text-center py-3 rounded-t-xl shadow-lg" style={{ fontWeight: 700 }}>
                <div className="text-[19px]">দ্বিতীয় দশক</div>
                <div className="text-[13px]" style={{ fontWeight: 500 }}>মাগফিরাতের দশক</div>
              </div>
              <div className="border-[3px] border-[#7B3E9D] rounded-b-xl overflow-hidden bg-white shadow-xl">
                <div className="grid grid-cols-3 bg-[#7B3E9D] text-white text-center py-2.5 text-[15px]" style={{ fontWeight: 700 }}>
                  <div>রমযান</div>
                  <div>সাহরী</div>
                  <div>ইফতার</div>
                </div>
                {secondAshra.map((row, index) => (
                  <div
                    key={index}
                    className={`grid grid-cols-3 text-center py-2.5 border-t border-[#E8D5F0] text-[15px] ${
                      index % 2 === 0 ? "bg-[#FDFBF7]" : "bg-[#F9F6F0]"
                    }`}
                    style={{ fontWeight: 600 }}
                  >
                    <div className="text-[#7B3E9D]">{row.ramadan}</div>
                    <div className="text-[#2C3E50]">{row.sehri}</div>
                    <div className="text-[#D4A33D]" style={{ fontWeight: 700 }}>{row.iftar}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Third Ashra */}
            <div className="flex flex-col">
              <div className="bg-gradient-to-r from-[#D4A33D] to-[#E6B84D] text-white text-center py-3 rounded-t-xl shadow-lg" style={{ fontWeight: 700 }}>
                <div className="text-[19px]">তৃতীয় দশক</div>
                <div className="text-[13px]" style={{ fontWeight: 500 }}>নাজাতের দশক</div>
              </div>
              <div className="border-[3px] border-[#7B3E9D] rounded-b-xl overflow-hidden bg-white shadow-xl">
                <div className="grid grid-cols-3 bg-[#7B3E9D] text-white text-center py-2.5 text-[15px]" style={{ fontWeight: 700 }}>
                  <div>রমযান</div>
                  <div>সাহরী</div>
                  <div>ইফতার</div>
                </div>
                {thirdAshra.map((row, index) => (
                  <div
                    key={index}
                    className={`grid grid-cols-3 text-center py-2.5 border-t border-[#E8D5F0] text-[15px] ${
                      index % 2 === 0 ? "bg-[#FDFBF7]" : "bg-[#F9F6F0]"
                    }`}
                    style={{ fontWeight: 600 }}
                  >
                    <div className="text-[#7B3E9D]">{row.ramadan}</div>
                    <div className="text-[#2C3E50]">{row.sehri}</div>
                    <div className="text-[#D4A33D]" style={{ fontWeight: 700 }}>{row.iftar}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Section with Sidebars */}
          <div className="mt-2 text-center w-full relative">
            {/* Left Sidebar */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[25px] h-[140px] bg-gradient-to-br from-[#9B4EBD] to-[#7B3E9D] rounded-r-lg"></div>
            
            {/* Right Sidebar */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[25px] h-[140px] bg-gradient-to-bl from-[#9B4EBD] to-[#7B3E9D] rounded-l-lg"></div>

            <div className="px-8">
              {/* Source */}
              <p className="text-[14.5px] text-[#2C3E50] mb-2" style={{ fontWeight: 600 }}>
                * উৎস: ইসলামিক ফাউন্ডেশন বাংলাদেশ
              </p>

              {/* Disclaimer */}
              <div className="text-[13px] text-[#5D6D7E] leading-relaxed mb-2.5">
                <p className="mb-1">* ১লা রমযান চাঁদ দেখার উপর নির্ভরশীল। সেহরী ও ইফতারের সময়সূচি শুধুমাত্র ঢাকা জেলার জন্য প্রযোজ্য।</p>
                <p>* সাহরীর শেষ সময় অর্থ সুবহে সাদিকের সময়। সতর্কতার জন্য সুবহে সাদিকের ৩ মিনিট পর ফজরের আযান দেওয়া হয়।</p>
              </div>

              {/* Decorative Divider */}
              <div className="flex items-center justify-center gap-2 my-2">
                <div className="w-[50px] h-[2px] bg-gradient-to-r from-transparent to-[#D4A33D]"></div>
                <svg width="14" height="14" viewBox="0 0 16 16">
                  <circle cx="8" cy="8" r="6" fill="none" stroke="#D4A33D" strokeWidth="1.5" />
                  <circle cx="8" cy="8" r="2" fill="#D4A33D" />
                </svg>
                <div className="w-[50px] h-[2px] bg-gradient-to-l from-transparent to-[#D4A33D]"></div>
              </div>

              {/* Social Links */}
              <div className="text-[11.5px] text-[#7B3E9D] leading-relaxed" style={{ fontWeight: 600 }}>
                <p>IUB Pathfinders of Deen - fb.com/iubpathfinders</p>
                <p>IUB Muslim Community - fb.com/groups/1329233181199306</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Corner Decorations */}
        <div className="absolute bottom-[10px] left-[40px]">
          <svg width="50" height="50" viewBox="0 0 50 50">
            <path d="M 25 8 Q 18 25, 25 42 Q 35 38, 38 25 Q 35 12, 25 8 Z" fill="#D4A33D" opacity="0.7" />
            <circle cx="31" cy="18" r="3" fill="#F5F1E8" />
          </svg>
        </div>
        <div className="absolute bottom-[10px] right-[40px] transform scale-x-[-1]">
          <svg width="50" height="50" viewBox="0 0 50 50">
            <path d="M 25 8 Q 18 25, 25 42 Q 35 38, 38 25 Q 35 12, 25 8 Z" fill="#D4A33D" opacity="0.7" />
            <circle cx="31" cy="18" r="3" fill="#F5F1E8" />
          </svg>
        </div>
      </div>
    </div>
  );
});
