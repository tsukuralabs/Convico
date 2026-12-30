interface ConvicoLogoProps {
  className?: string;
  showText?: boolean;
  uppercase?: boolean;
}

/**
 * Circular crescent-C Convico brand mark matching the reference header & footer monogram.
 */
export default function ConvicoLogo({
  className = 'h-7 w-7',
  showText = true,
  uppercase = false,
}: ConvicoLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className={`shrink-0 ${className}`}
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M23.5 13.4a7.1 7.1 0 1 0 0 9.2"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M16.2 18h6.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="24.2" cy="18" r="1.4" fill="#B892F2" />
      </svg>
      {showText && (
        <span
          className={`font-display leading-none text-white ${
            uppercase
              ? 'text-[17px] font-medium uppercase tracking-[0.22em]'
              : 'text-[22px] font-medium tracking-[0.01em]'
          }`}
        >
          Convico
        </span>
      )}
    </span>
  );
}
