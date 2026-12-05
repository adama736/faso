export default function Logo({ size = 44 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Logo SDS" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#0B1B33" stroke="#F0A53A" strokeWidth="3" />
      <text x="50" y="45" textAnchor="middle" fontFamily="Bricolage Grotesque,Segoe UI,Arial,sans-serif" fontWeight="800" fontSize="24" fill="#F5F7FA" letterSpacing="1">SDS</text>
      <path d="M30 68a20 20 0 0 1 40 0z" fill="#F0A53A" />
      <path d="M24 72h52M32 78h36" stroke="#F0A53A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
