export default function Logo() {
  return (
    <a href="/" className="flex items-center gap-3 no-underline">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="8" fill="#1A2D47" />
        <rect x="7" y="25" width="5" height="8" rx="1.5" fill="#388FC3" />
        <rect x="14" y="19" width="5" height="14" rx="1.5" fill="white" />
        <rect x="21" y="22" width="5" height="11" rx="1.5" fill="#388FC3" />
        <rect x="28" y="14" width="5" height="19" rx="1.5" fill="white" />
      </svg>
      <div>
        <div className="flex items-center gap-2">
          <span
            className="text-[20px] font-bold text-[#1A2D47] leading-none"
            style={{ fontFamily: "'Poppins', system-ui, sans-serif", letterSpacing: '-0.02em' }}
          >
            SportStats
          </span>
          <span className="text-[11px] bg-[#1A2D47] text-white px-[9px] py-[2px] rounded-full font-medium leading-[18px]" style={{ letterSpacing: '0.03em' }}>
            štatistiky
          </span>
        </div>
        <p className="text-[12px] text-[#9ca3af] mt-0.5 mb-0">Good Idead Sport Slovakia</p>
      </div>
    </a>
  );
}
