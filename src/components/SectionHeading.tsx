import type { ReactNode } from 'react';

type SectionHeadingProps = {
  title: ReactNode;
  children?: ReactNode;
  align?: 'center' | 'left';
  /** Room for a long title to stay on one line. */
  wide?: boolean;
};

export default function SectionHeading({ title, children, align = 'center', wide = false }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? `mx-auto ${wide ? 'max-w-4xl' : 'max-w-2xl'} text-center` : 'max-w-2xl'}>
      <h2 className="text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[3.25rem]">{title}</h2>
      {children && (
        <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-secondary)] md:text-xl">{children}</p>
      )}
    </div>
  );
}
