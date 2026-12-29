import { SERVICES } from '../data/content';
import { siteConfig } from '../siteConfig';
import { isFilled } from '../utils/siteHelpers';
import { AppLink } from '../components/NavigationContext';

export function PricingPage() {
  const hasAnyDeliveryTime = SERVICES.some((service) =>
    isFilled(siteConfig.services[service.id].deliveryTime),
  );
  const hasGstin = isFilled(siteConfig.gstin);

  return (
    <div>
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] font-semibold text-[#14213D]">
            Pricing
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18px] leading-[1.65] text-[#3F4E69] prose-measure">
            By word count, service and deadline. You get a fixed written quote before work starts.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F6F9] border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="border border-[#D6DFE8] bg-white divide-y divide-[#D6DFE8]">
            {SERVICES.map((service) => {
              const cfg = siteConfig.services[service.id];
              const priceFilled = isFilled(cfg.startingPrice);
              const deliveryFilled = isFilled(cfg.deliveryTime);

              return (
                <div
                  key={service.id}
                  className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center"
                >
                  <div className="md:col-span-6">
                    <p className="font-mono text-[13px] text-[#3F4E69] tabular-nums">
                      {service.number}
                    </p>
                    <h2 className="mt-1 font-serif text-[22px] font-semibold text-[#14213D]">
                      <AppLink
                        href={`/services?service=${service.id}#${service.id}`}
                        selectService={service.id}
                        className="hover:underline underline-offset-4"
                      >
                        {service.title}
                      </AppLink>
                    </h2>
                    <p className="mt-1.5 text-[15px] text-[#3F4E69] prose-measure">
                      {service.deliverableSummary}
                    </p>
                  </div>

                  {hasAnyDeliveryTime && (
                    <div className="md:col-span-3">
                      {deliveryFilled && (
                        <div>
                          <p className="text-[13px] font-semibold text-[#3F4E69]">
                            Usual delivery time
                          </p>
                          <p className="mt-0.5 text-[16px] font-medium text-[#14213D] tabular-nums">
                            {cfg.deliveryTime}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    className={`${
                      hasAnyDeliveryTime ? 'md:col-span-3' : 'md:col-span-6'
                    } md:text-right`}
                  >
                    {priceFilled ? (
                      <div className="flex flex-col md:items-end gap-2">
                        <div>
                          <p className="text-[13px] font-semibold text-[#3F4E69]">Starting from</p>
                          <p className="text-[20px] font-semibold text-[#14213D] tabular-nums">
                            {cfg.startingPrice}
                          </p>
                        </div>
                        <AppLink
                          href={`/contact?service=${service.id}#quote`}
                          selectService={service.id}
                          className="inline-flex items-center justify-center px-4 py-2 border border-[#14213D] text-[#14213D] text-[15px] font-semibold hover:bg-[#F3F6F9] transition-colors whitespace-nowrap"
                        >
                          Get a quote
                        </AppLink>
                      </div>
                    ) : (
                      <AppLink
                        href={`/contact?service=${service.id}#quote`}
                        selectService={service.id}
                        className="inline-flex items-center justify-center px-5 py-2.5 bg-[#14213D] text-white text-[15px] font-semibold hover:bg-[#1E3158] transition-colors whitespace-nowrap"
                      >
                        Get a quote
                      </AppLink>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 max-w-[65ch] space-y-3 text-[16px] text-[#3F4E69]">
            <p>
              Every quote specifies the exact scope, what files you will receive and the delivery
              date. No work starts until you confirm in writing.
            </p>
            {hasGstin && (
              <p className="tabular-nums">
                GSTIN: <span className="font-semibold text-[#14213D]">{siteConfig.gstin.trim()}</span>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
