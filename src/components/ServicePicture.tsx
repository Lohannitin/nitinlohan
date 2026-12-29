import { SERVICE_VISUALS } from '../data/serviceVisuals';
import type { ServiceId } from '../siteConfig';

/** A service's picture on its own coloured panel. */
export function ServicePicture({ serviceId, className = '' }: { serviceId: ServiceId; className?: string }) {
  const { image, tint } = SERVICE_VISUALS[serviceId];
  return (
    <div className={`overflow-hidden rounded-2xl ${tint} ${className}`}>
      <img src={image} alt="" width={400} height={230} loading="lazy" className="mx-auto w-full max-w-[480px]" />
    </div>
  );
}
