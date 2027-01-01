import WordReveal from '../motion/WordReveal';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <WordReveal as="p" text={eyebrow} className="eyebrow mb-1.5 text-[#8E8E98]" />
      )}
      <WordReveal
        as="h2"
        text={title}
        staggerMs={48}
        baseDelayMs={60}
        className="font-display text-3xl font-medium tracking-[-0.015em] text-white sm:text-[36px]"
      />
      {description && (
        <WordReveal
          as="p"
          text={description}
          staggerMs={16}
          baseDelayMs={160}
          className="mt-1.5 text-sm leading-relaxed text-[#8E8E98]"
        />
      )}
    </div>
  );
}
