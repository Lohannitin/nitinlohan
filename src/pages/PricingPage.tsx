import pricingImage from '../assets/images/pricing.svg';
import { AppLink } from '../components/NavigationContext';
import { BUTTON, PageHeader } from '../components/ui';
import { SERVICES } from '../data/content';
import { SERVICE_VISUALS, serviceTileClass } from '../data/serviceVisuals';
import { siteConfig } from '../siteConfig';
import { isFilled } from '../utils/siteHelpers';

export function PricingPage() {
  const hasAnyDeliveryTime = SERVICES.some((service) =>
    isFilled(siteConfig.services[service.id].deliveryTime),
  );
  const hasGstin = isFilled(siteConfig.gstin);

  return (
    <div>
      <PageHeader title="Pricing" image={pricingImage}>
        <p className="prose-measure">
          By word count, service and deadline. You get a fixed written quote before work starts.
        </p>
      </PageHeader>

      <section className="bg-peacock-tint">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-20">
          <div className="divide-y divide-rule rounded-2xl bg-white shadow-card">
            {SERVICES.map((service) => {
              const cfg = siteConfig.services[service.id];
              const priceFilled = isFilled(cfg.startingPrice);
              const deliveryFilled = isFilled(cfg.deliveryTime);
              const { icon: Icon } = SERVICE_VISUALS[service.id];

              return (
                <div
                  key={service.id}
                  className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center"
                >
                  <div className="flex items-start gap-4 md:col-span-6">
                    <span aria-hidden="true" className={`mt-1 h-12 w-12 ${serviceTileClass(service.id)}`}>
                      <Icon size={24} />
                    </span>
                    <div>
                      <h2 className="font-serif text-[22px] leading-[1.3] font-semibold">
                        <AppLink
                          href={`/services?service=${service.id}#${service.id}`}
                          selectService={service.id}
                          className="hover:underline underline-offset-4"
                        >
                          {service.title}
                        </AppLink>
                      </h2>
                      <p className="mt-1.5 text-[15px] text-ink-soft prose-measure">
                        {service.deliverableSummary}
                      </p>
                    </div>
                  </div>

                  {hasAnyDeliveryTime && (
                    <div className="md:col-span-3">
                      {deliveryFilled && (
                        <div>
                          <p className="text-[13px] font-semibold text-ink-soft">
                            Usual delivery time
                          </p>
                          <p className="mt-0.5 text-[16px] font-medium text-ink tabular-nums">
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
                          <p className="text-[13px] font-semibold text-ink-soft">Starting from</p>
                          <p className="text-[20px] font-semibold text-ink tabular-nums">
                            {cfg.startingPrice}
                          </p>
                        </div>
                        <AppLink
                          href={`/contact?service=${service.id}#quote`}
                          selectService={service.id}
                          className={BUTTON.primary}
                        >
                          Get a quote
                        </AppLink>
                      </div>
                    ) : (
                      <AppLink
                        href={`/contact?service=${service.id}#quote`}
                        selectService={service.id}
                        className={BUTTON.primary}
                      >
                        Get a quote
                      </AppLink>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 max-w-[65ch] space-y-3 text-[16px] text-ink-soft">
            <p>
              Every quote specifies the exact scope, what files you will receive and the delivery
              date. No work starts until you confirm in writing.
            </p>
            {hasGstin && (
              <p className="tabular-nums">
                GSTIN: <span className="font-semibold text-ink">{siteConfig.gstin.trim()}</span>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
