export default function WarningBanner() {
  return (
    <div
      className="flex items-center gap-2 rounded-lg mb-6 px-4 py-2"
      style={{ background: '#FFF8E1', border: '1px solid #F9A825' }}
    >
      <span className="text-[18px] leading-none">⚠️</span>
      <span className="text-[13px] font-medium" style={{ color: '#7B5E00' }}>
        Neverifikované, neoficiálne čísla — beta verzia
      </span>
    </div>
  );
}
