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
        <p className="eyebrow mb-1.5 text-[#8E8E98]">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl font-medium tracking-[-0.015em] text-white sm:text-[36px]">
        {title}
      </h2>
      {description && (
        <p className="mt-1.5 text-sm leading-relaxed text-[#8E8E98]">
          {description}
        </p>
      )}
    </div>
  );
}
