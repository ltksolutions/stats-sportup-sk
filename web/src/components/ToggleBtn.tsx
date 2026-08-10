export default function ToggleBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-md border"
      style={{
        padding: '3px 8px',
        borderColor: active ? '#388FC3' : '#e5e7eb',
        background: active ? '#EBF5FB' : 'white',
        color: active ? '#1A2D47' : '#374151',
        fontSize: 11,
        fontWeight: active ? 700 : 400,
      }}
    >
      {children}
    </button>
  );
}
