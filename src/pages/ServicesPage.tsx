import { SERVICES } from '../data/content';
import { ServiceExampleById } from '../components/ServiceExamples';
import { AppLink, useNavigation } from '../components/NavigationContext';

export function ServicesPage() {
  const { selectedService } = useNavigation();

  return (
    <div>
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] font-semibold text-[#14213D]">
            Services
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18px] leading-[1.65] text-[#3F4E69] prose-measure">
            Every project is delivered with tracked changes, reproducible code or written notes so
            you understand each decision and keep full ownership of your research.
          </p>

          <nav
            aria-label="Jump to service"
            className="mt-5 grid grid-cols-1 sm:flex sm:flex-wrap gap-x-5 gap-y-1.5 text-[14px] sm:text-[15px]"
          >
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="text-[#14213D] underline underline-offset-4 hover:text-[#3F4E69]"
              >
                {service.number}. {service.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {SERVICES.map((service, index) => {
        const isAlt = index % 2 === 0;
        const isSelected = selectedService === service.id;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-20 border-b border-[#D6DFE8] ${
              isAlt ? 'bg-[#F3F6F9]' : 'bg-white'
            }`}
          >
            <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 text-[13px] font-mono text-[#3F4E69] tabular-nums">
                    <span>{service.number}</span>
                    {isSelected && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-sans font-semibold text-[#14213D]">
                          Selected for your quote
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="mt-2 font-serif text-[26px] sm:text-[30px] leading-[1.22] font-semibold text-[#14213D]">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-[17px] leading-[1.65] text-[#14213D] prose-measure">
                    {service.description}
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.6] text-[#3F4E69] prose-measure">
                    <span className="font-semibold text-[#14213D]">What you receive: </span>
                    {service.deliverableSummary}
                  </p>

                  <div className="mt-6">
                    <AppLink
                      href={`/contact?service=${service.id}#quote`}
                      selectService={service.id}
                      className="inline-flex items-center justify-center px-5 py-2.5 bg-[#14213D] text-white text-[15px] font-semibold hover:bg-[#1E3158] transition-colors whitespace-nowrap"
                    >
                      Get a quote for this service
                    </AppLink>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ServiceExampleById serviceId={service.id} />
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
