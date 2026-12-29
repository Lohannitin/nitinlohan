import { useState } from 'react';
import { HERO_MANUSCRIPT } from '../data/content';

export type ManuscriptMode = 'draft' | 'marked' | 'final';

const MODES: { id: ManuscriptMode; label: string }[] = [
  { id: 'draft', label: 'Draft' },
  { id: 'marked', label: 'Marked up' },
  { id: 'final', label: 'Final' },
];

interface HeroManuscriptProps {
  mode?: ManuscriptMode;
  onModeChange?: (mode: ManuscriptMode) => void;
}

export function HeroManuscript({ mode: controlledMode, onModeChange }: HeroManuscriptProps) {
  const [internalMode, setInternalMode] = useState<ManuscriptMode>('marked');
  const activeMode = controlledMode ?? internalMode;

  const setMode = (next: ManuscriptMode) => {
    setInternalMode(next);
    onModeChange?.(next);
  };

  return (
    <section
      id="hero-manuscript"
      aria-label="Illustrative manuscript edit"
      className="border border-[#D6DFE8] bg-white"
    >
      <div className="px-4 py-3 border-b border-[#D6DFE8] bg-[#F3F6F9] flex flex-wrap items-center justify-between gap-3">
        <div className="text-[13px] text-[#3F4E69] flex items-center gap-2">
          <span className="font-semibold text-[#14213D]">Manuscript sheet</span>
          <span aria-hidden="true">·</span>
          <span>Illustrative example</span>
        </div>

        <div
          role="tablist"
          aria-label="Manuscript view"
          className="inline-flex border border-[#D6DFE8] bg-white"
        >
          {MODES.map((tab) => {
            const isSelected = activeMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`manuscript-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls="manuscript-panel"
                onClick={() => setMode(tab.id)}
                className={`px-3 py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#14213D] text-white'
                    : 'bg-white text-[#14213D] hover:bg-[#F3F6F9]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="manuscript-panel"
        role="tabpanel"
        aria-labelledby={`manuscript-tab-${activeMode}`}
        className="p-4 sm:p-6"
      >
        {activeMode === 'draft' && (
          <div>
            <p className="font-serif text-[18px] leading-[1.75] text-[#14213D]">
              {HERO_MANUSCRIPT.draft}
            </p>
            <p className="mt-5 pt-3 border-t border-[#D6DFE8] text-[14px] text-[#3F4E69]">
              Original draft — one 36-word sentence combining scope, an untested statistical claim and an unsupported cause.
            </p>
          </div>
        )}

        {activeMode === 'marked' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7">
              <p className="font-serif text-[18px] leading-[1.85] text-[#14213D]">
                <del className="manuscript-del">In this</del>{' '}
                <ins className="manuscript-ins">This</ins> study{' '}
                <del className="manuscript-del">we have studied the</del>{' '}
                <ins className="manuscript-ins">examines</ins> daily{' '}
                <ins className="manuscript-ins">monsoon</ins> rainfall{' '}
                <del className="manuscript-del">of monsoon</del> over India from 1951 to{' '}
                <span className="whitespace-nowrap">
                  2020<ins className="manuscript-ins">.</ins>
                  <sup className="text-[#C8243B] font-sans font-semibold text-[12px] ml-0.5">[1]</sup>
                </span>{' '}
                <del className="manuscript-del">and it was found that there is a</del>{' '}
                <span className="whitespace-nowrap">
                  <del className="manuscript-del">significant</del>
                  <sup className="text-[#C8243B] font-sans font-semibold text-[12px] ml-0.5">[2]</sup>
                </span>{' '}
                <del className="manuscript-del">increase in the extreme</del>{' '}
                <ins className="manuscript-ins">Extreme</ins> rainfall events{' '}
                <ins className="manuscript-ins">became more frequent over this period</ins>{' '}
                <del className="manuscript-del">which is due to climate</del>{' '}
                <span className="whitespace-nowrap">
                  <del className="manuscript-del">change</del>
                  <sup className="text-[#C8243B] font-sans font-semibold text-[12px] ml-0.5">[3]</sup>.
                </span>
              </p>

              <p className="mt-5 pt-3 border-t border-[#D6DFE8] text-[13px] text-[#3F4E69]">
                <span className="manuscript-del">Struck through</span>: deletion
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="manuscript-ins">Underlined</span>: insertion
              </p>
            </div>

            <aside
              aria-label="Editor margin notes"
              className="lg:col-span-5 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#D6DFE8] lg:pl-5"
            >
              <p className="text-[13px] font-semibold text-[#C8243B] mb-2.5">Margin notes</p>
              <ol className="space-y-3 text-[14px] leading-[1.55] text-[#C8243B]">
                {HERO_MANUSCRIPT.notes.map((note) => (
                  <li key={note.id} className="flex items-start gap-2">
                    <span className="font-semibold tabular-nums shrink-0">[{note.id}]</span>
                    <span>{note.text}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        )}

        {activeMode === 'final' && (
          <div>
            <p className="font-serif text-[18px] leading-[1.75] text-[#14213D]">
              {HERO_MANUSCRIPT.final}
            </p>
            <p className="mt-5 pt-3 border-t border-[#D6DFE8] text-[14px] text-[#3F4E69]">
              Final text after you review and accept the tracked changes — two clear sentences matching what the data actually show.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
