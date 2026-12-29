import type { ReactNode } from 'react';

const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2.5 rounded-xl border-2 px-6 py-2.5 text-[16px] font-semibold whitespace-nowrap transition-colors';

/** Class names for buttons and button-like links, so every page shares the same four styles. */
export const BUTTON = {
  primary: `${BUTTON_BASE} border-transparent bg-marigold text-ink hover:bg-marigold-deep`,
  dark: `${BUTTON_BASE} border-transparent bg-peacock text-white hover:bg-peacock-deep`,
  outline: `${BUTTON_BASE} border-peacock bg-white text-peacock hover:bg-peacock-tint`,
  outlineOnDark: `${BUTTON_BASE} border-white/60 text-white hover:bg-white/10`,
};

/** WhatsApp logo from simple-icons (CC0). */
export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

interface PageHeaderProps {
  title: string;
  /** Illustration shown beside the title. */
  image?: string;
  /** Leave empty when the picture only decorates the page. */
  imageAlt?: string;
  children?: ReactNode;
}

/** Coloured band at the top of every page except Home. */
export function PageHeader({ title, image, imageAlt = '', children }: PageHeaderProps) {
  return (
    <section className="on-dark overflow-hidden bg-peacock text-white">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-x-10 px-4 sm:px-6 md:grid-cols-12 md:items-end">
        <div
          className={`pt-12 sm:pt-16 md:self-center md:pb-16 ${
            image ? 'pb-8 md:col-span-7' : 'pb-12 md:col-span-9'
          }`}
        >
          <h1 className="font-serif text-[36px] leading-[1.1] font-semibold tracking-tight text-white sm:text-[48px]">
            {title}
          </h1>
          <div className="mt-4 text-[17px] leading-[1.65] text-white/85 sm:text-[18px]">{children}</div>
        </div>
        {image && (
          <img
            src={image}
            alt={imageAlt}
            className="mx-auto aspect-[42/33] w-full max-w-[290px] object-contain object-bottom md:col-span-5 md:max-w-[440px]"
          />
        )}
      </div>
    </section>
  );
}
