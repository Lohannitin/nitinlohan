import {
  ChartScatter,
  LibraryBig,
  PenLine,
  PencilRuler,
  Presentation,
  ScanSearch,
  type LucideIcon,
} from 'lucide-react';
import analysisImage from '../assets/images/service-analysis.svg';
import editingImage from '../assets/images/service-editing.svg';
import formattingImage from '../assets/images/service-formatting.svg';
import guidanceImage from '../assets/images/service-guidance.svg';
import journalImage from '../assets/images/service-journal.svg';
import similarityImage from '../assets/images/service-similarity.svg';
import type { ServiceId } from '../siteConfig';

interface ServiceVisual {
  image: string;
  icon: LucideIcon;
  /** Pale background that sits behind the picture. */
  tint: string;
  /** Strong version of the same colour, dark enough for a white icon. */
  solid: string;
}

export const SERVICE_VISUALS: Record<ServiceId, ServiceVisual> = {
  editing: { image: editingImage, icon: PenLine, tint: 'bg-[#FFE3EA]', solid: 'bg-[#C8243B]' },
  similarity: { image: similarityImage, icon: ScanSearch, tint: 'bg-[#FFF0C9]', solid: 'bg-[#B86E00]' },
  analysis: { image: analysisImage, icon: ChartScatter, tint: 'bg-[#DCEBFF]', solid: 'bg-[#2566C8]' },
  journal: { image: journalImage, icon: LibraryBig, tint: 'bg-[#E9E4FF]', solid: 'bg-[#5A49D6]' },
  formatting: { image: formattingImage, icon: PencilRuler, tint: 'bg-[#D8F3EA]', solid: 'bg-[#0F7F66]' },
  guidance: { image: guidanceImage, icon: Presentation, tint: 'bg-[#FFE4D3]', solid: 'bg-[#CF4B17]' },
};

/** Small coloured tile with the service's icon. */
export function serviceTileClass(serviceId: ServiceId): string {
  return `inline-flex shrink-0 items-center justify-center rounded-lg text-white ${SERVICE_VISUALS[serviceId].solid}`;
}
