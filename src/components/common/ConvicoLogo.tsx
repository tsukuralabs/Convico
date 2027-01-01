export const CONVICO_LOGOS = {
  circle: '/logo/convico%20circle%20logo.png',
  mark: '/logo/Convico%20logo%20png.png',
  square: '/logo/Convico%20new%20logo.jpg.jpeg',
} as const;

export type ConvicoLogoVariant = keyof typeof CONVICO_LOGOS;

interface ConvicoLogoProps {
  className?: string;
  showText?: boolean;
  uppercase?: boolean;
  variant?: ConvicoLogoVariant;
}

/**
 * Official Convico brand mark rendered from the assets in `public/logo/`.
 */
export default function ConvicoLogo({
  className = 'h-7 w-7',
  showText = true,
  uppercase = false,
  variant = 'circle',
}: ConvicoLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {variant === 'mark' ? (
        <span
          className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
          aria-hidden="true"
        >
          <img
            src={CONVICO_LOGOS.mark}
            alt=""
            loading="eager"
            decoding="async"
            draggable={false}
            className="h-full w-full max-w-none translate-y-[2.1%] scale-[1.55] object-contain mix-blend-screen brightness-[0.99] contrast-[1.06]"
          />
        </span>
      ) : (
        <img
          src={CONVICO_LOGOS[variant]}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          className={`shrink-0 object-contain ${
            variant === 'circle' ? 'rounded-full' : 'rounded-xl'
          } ${className}`}
        />
      )}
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
