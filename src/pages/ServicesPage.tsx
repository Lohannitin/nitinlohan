import servicesImage from '../assets/images/services.svg';
import { AppLink, useNavigation } from '../components/NavigationContext';
import { ServiceExampleById } from '../components/ServiceExamples';
import { ServicePicture } from '../components/ServicePicture';
import { BUTTON, PageHeader } from '../components/ui';
import { SERVICES } from '../data/content';
import { SERVICE_VISUALS, serviceTileClass } from '../data/serviceVisuals';

export function ServicesPage() {
  const { selectedService } = useNavigation();

  return (
    <div>
      <PageHeader title="Services" image={servicesImage}>
        <p className="prose-measure">
          Every project is delivered with tracked changes, reproducible code or written notes so you
          understand each decision and keep full ownership of your research.
        </p>

        <nav aria-label="Jump to service" className="mt-7 grid grid-cols-1 gap-2.5 text-[15px] font-medium sm:grid-cols-2">
          {SERVICES.map((service) => {
            const { icon: Icon } = SERVICE_VISUALS[service.id];
            return (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="flex items-center gap-3 rounded-xl bg-white/10 p-2 pr-3 leading-tight text-white transition-colors hover:bg-white/20"
              >
                <span aria-hidden="true" className={`h-9 w-9 ${serviceTileClass(service.id)}`}>
                  <Icon size={19} />
                </span>
                {service.shortTitle}
              </a>
            );
          })}
        </nav>
      </PageHeader>

      {SERVICES.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`scroll-mt-16 ${index % 2 === 0 ? 'bg-white' : 'bg-peacock-tint'}`}
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-x-10 gap-y-6 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ServicePicture serviceId={service.id} />

              {selectedService === service.id && (
                <p className="mt-5 inline-block rounded-full bg-marigold px-3 py-0.5 text-[14px] font-semibold">
                  Selected for your quote
                </p>
              )}

              <h2 className="mt-5 font-serif text-[28px] leading-[1.2] font-semibold tracking-tight sm:text-[34px]">
                {service.title}
              </h2>

              <p className="prose-measure mt-3 text-[17px] leading-[1.65] text-ink-soft">{service.description}</p>
            </div>

            <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
              <ServiceExampleById serviceId={service.id} />

              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[46ch] text-[16px] leading-[1.55] text-ink-soft">
                  <span className="font-semibold text-ink">What you receive: </span>
                  {service.deliverableSummary}
                </p>
                <AppLink
                  href={`/contact?service=${service.id}#quote`}
                  selectService={service.id}
                  className={`shrink-0 ${BUTTON.primary}`}
                >
                  Get a quote for this service
                </AppLink>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
