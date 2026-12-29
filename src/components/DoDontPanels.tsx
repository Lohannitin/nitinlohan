import { Check, X } from 'lucide-react';
import { WHAT_WE_DO, WHAT_WE_DONT_DO } from '../data/content';

const PANELS = [
  { title: 'What we do', items: WHAT_WE_DO, Icon: Check, panel: 'bg-[#DDF5EC]', badge: 'bg-edit-ins' },
  { title: "What we don't do", items: WHAT_WE_DONT_DO, Icon: X, panel: 'bg-[#FFE6EA]', badge: 'bg-edit-del' },
];

export function DoDontPanels() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[5fr_7fr]">
      {PANELS.map(({ title, items, Icon, panel, badge }) => (
        <div key={title} className={`rounded-2xl p-6 sm:p-8 ${panel}`}>
          <h2 className="font-serif text-[26px] leading-[1.25] font-semibold">{title}</h2>
          <ul className="mt-5 space-y-3.5">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[17px] leading-[1.5]">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${badge}`}
                >
                  <Icon size={15} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
