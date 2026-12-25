export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 14h68M58 4l18 10-18 10"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}

export function Stamp18({ label }: { label: string }) {
  return (
    <span className="stamp h-16 w-16 text-[0.8rem] text-signal" aria-hidden="true">
      {label}
    </span>
  );
}

export function Tape({ children, rotate = 3 }: { children: string; rotate?: number }) {
  return (
    <span className="tape inline-block" style={{ transform: `rotate(${rotate}deg)` }}>
      {children}
    </span>
  );
}
