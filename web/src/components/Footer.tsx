export default function Footer() {
  return (
    <footer className="border-t border-slate-200 pt-4 text-[12px] text-[#9ca3af] text-center">
      <p className="m-0">Dáta: Informačný systém športu SR · stats.sportup.sk</p>
      <p className="m-0 mt-1">
        Autor štatistík:{' '}
        <a href="mailto:jan.letko@ltk.solutions" className="text-[#9ca3af] underline">
          Ján Letko
        </a>{' '}
        · 2026 · za know-how ďakujeme{' '}
        <a
          href="https://ltk.solutions/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9ca3af] underline"
        >
          LTK Solutions, s.r.o.
        </a>
      </p>
    </footer>
  );
}
