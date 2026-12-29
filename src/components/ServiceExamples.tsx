import type { ServiceId } from '../siteConfig';

function ExampleFrame({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="border border-[#D6DFE8] bg-white">
      <figcaption className="px-4 py-2.5 border-b border-[#D6DFE8] bg-[#F3F6F9] flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#3F4E69]">
        <span className="font-semibold text-[#14213D]">{title}</span>
        <span>Illustrative example</span>
      </figcaption>
      <div className="p-4 sm:p-5">{children}</div>
    </figure>
  );
}

export function EditingExample() {
  return (
    <ExampleFrame title="Tracked sentence">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-8">
          <p className="font-serif text-[17px] leading-[1.8] text-[#14213D]">
            <del className="manuscript-del">The experiment was conducted by us in order to check</del>{' '}
            <ins className="manuscript-ins">We tested</ins> whether{' '}
            <del className="manuscript-del">the</del> soil moisture{' '}
            <del className="manuscript-del">is having an effect on</del>{' '}
            <ins className="manuscript-ins">affects</ins> root length after{' '}
            <del className="manuscript-del">a period of</del> 14 days
            <sup className="text-[#C8243B] font-sans font-semibold text-[12px] ml-0.5">[1]</sup>.
          </p>
        </div>
        <div className="md:col-span-4 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-[#D6DFE8] md:pl-4">
          <p className="text-[14px] leading-[1.55] text-[#C8243B]">
            <span className="font-semibold">[1]</span> Active voice cuts 16 filler words while keeping your exact method and timing intact.
          </p>
        </div>
      </div>
    </ExampleFrame>
  );
}

export function SimilarityExample() {
  return (
    <ExampleFrame title="Highlighted match to cited paraphrase">
      <div className="space-y-4">
        <div>
          <p className="text-[13px] font-semibold text-[#3F4E69] mb-1">
            Flagged overlap in report (Match #4 — continuous text)
          </p>
          <p className="font-serif text-[16px] leading-[1.7] text-[#14213D] bg-[#F3F6F9] px-3 py-2 border border-[#D6DFE8]">
            <span className="manuscript-del">
              Linear regression assumes that residuals are independent, homoscedastic, and normally distributed around zero.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-3 border-t border-[#D6DFE8]">
          <div className="md:col-span-8">
            <p className="text-[13px] font-semibold text-[#3F4E69] mb-1">
              Revised with citation (for your approval)
            </p>
            <p className="font-serif text-[16px] leading-[1.7] text-[#14213D]">
              <ins className="manuscript-ins">
                Ordinary least-squares estimates rely on three residual conditions: independence, constant variance and a normal distribution with zero mean (Montgomery et al., 2021).
              </ins>
              <sup className="text-[#C8243B] font-sans font-semibold text-[12px] ml-0.5">[1]</sup>
            </p>
          </div>
          <div className="md:col-span-4 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-[#D6DFE8] md:pl-4">
            <p className="text-[14px] leading-[1.55] text-[#C8243B]">
              <span className="font-semibold">[1]</span> Standard textbook wording rewritten in your voice and attributed to the primary source.
            </p>
          </div>
        </div>
      </div>
    </ExampleFrame>
  );
}

const SCATTER_POINTS: [number, number][] = [
  [0.12, 6.2],
  [0.24, 6.8],
  [0.31, 6.4],
  [0.42, 7.6],
  [0.51, 8.1],
  [0.58, 7.9],
  [0.67, 8.7],
  [0.74, 9.3],
  [0.86, 9.6],
  [0.95, 10.4],
  [1.08, 10.8],
  [1.16, 11.4],
];

export function DataAnalysisExample() {
  const mapX = (x: number) => 48 + (x / 1.3) * 236;
  const mapY = (y: number) => 168 - ((y - 5) / 7) * 136;

  // Least-squares fit of SCATTER_POINTS: y = 5.33 + 5.13 * x
  const x1 = 0.08;
  const x2 = 1.22;
  const y1 = 5.33 + 5.13 * x1;
  const y2 = 5.33 + 5.13 * x2;

  return (
    <ExampleFrame title="Scatter plot with fitted line and Python script">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6">
          <svg
            viewBox="0 0 310 212"
            role="img"
            aria-label="Illustrative scatter plot of extreme rainfall days against temperature anomaly with a linear fit showing slope 5.13 days per degree Celsius, R squared 0.98, and p less than 0.001"
            className="w-full h-auto block border border-[#D6DFE8] bg-white"
          >
            {/* Gridlines */}
            {[6, 8, 10, 12].map((val) => (
              <g key={val}>
                <line
                  x1="48"
                  y1={mapY(val)}
                  x2="288"
                  y2={mapY(val)}
                  stroke="#E8EEF4"
                  strokeWidth="1"
                />
                <text
                  x="42"
                  y={mapY(val) + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="#3F4E69"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {val}
                </text>
              </g>
            ))}

            {[0, 0.4, 0.8, 1.2].map((val) => (
              <g key={val}>
                <line
                  x1={mapX(val)}
                  y1="168"
                  x2={mapX(val)}
                  y2="172"
                  stroke="#14213D"
                  strokeWidth="1"
                />
                <text
                  x={mapX(val)}
                  y="184"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#3F4E69"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1="48" y1="24" x2="48" y2="168" stroke="#14213D" strokeWidth="1.25" />
            <line x1="48" y1="168" x2="288" y2="168" stroke="#14213D" strokeWidth="1.25" />

            {/* Fitted regression line */}
            <line
              x1={mapX(x1)}
              y1={mapY(y1)}
              x2={mapX(x2)}
              y2={mapY(y2)}
              stroke="#C8243B"
              strokeWidth="1.75"
              strokeDasharray="4 2"
            />

            {/* Data points */}
            {SCATTER_POINTS.map(([px, py], idx) => (
              <circle
                key={idx}
                cx={mapX(px)}
                cy={mapY(py)}
                r="3.2"
                fill="#14213D"
              />
            ))}

            {/* Annotation */}
            <text
              x="58"
              y="40"
              fontSize="10"
              fill="#14213D"
              fontFamily="IBM Plex Mono, monospace"
            >
              slope = 5.13, R² = 0.98, p &lt; 0.001
            </text>

            {/* Axis labels */}
            <text
              x="168"
              y="202"
              textAnchor="middle"
              fontSize="10.5"
              fill="#14213D"
              fontFamily="Source Sans 3, sans-serif"
            >
              Temperature anomaly (°C)
            </text>
            <text
              x="14"
              y="98"
              textAnchor="middle"
              fontSize="10.5"
              fill="#14213D"
              fontFamily="Source Sans 3, sans-serif"
              transform="rotate(-90 14 98)"
            >
              Extreme rain days
            </text>
          </svg>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <pre className="bg-[#F3F6F9] border border-[#D6DFE8] p-3.5 text-[13px] leading-[1.6] font-mono text-[#14213D] overflow-x-auto">
            <code>{`from scipy.stats import linregress
import matplotlib.pyplot as plt

res = linregress(df["temp_anom"], df["extreme_days"])
plt.scatter(df["temp_anom"], df["extreme_days"])
plt.plot(x_grid, res.intercept + res.slope * x_grid)
print(f"slope={res.slope:.2f}, p={res.pvalue:.4f}")`}</code>
          </pre>
          <p className="mt-2.5 text-[14px] text-[#3F4E69]">
            Delivered as reproducible Python code with a line-by-line walkthrough of model assumptions and residual checks.
          </p>
        </div>
      </div>
    </ExampleFrame>
  );
}

export function JournalChecklistExample() {
  const rows = [
    {
      criterion: 'Scope match',
      journalA: 'Fits regional hydrology & monsoon extremes',
      journalB: 'Too broad; favours global models',
    },
    {
      criterion: 'Indexing verified',
      journalA: 'Scopus Q2, Web of Science (SCIE)',
      journalB: 'Scopus Q3 (checked on source list)',
    },
    {
      criterion: 'Publication fee',
      journalA: 'Hybrid: Rs 0 subscription option',
      journalB: 'Open access APC applies',
    },
    {
      criterion: 'Predatory check',
      journalA: 'Editorial board, DOIs & archive verified',
      journalB: 'Verified publisher, slower review',
    },
  ];

  return (
    <ExampleFrame title="Journal shortlist checklist">
      <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <table className="w-full text-left border-collapse text-[14px]">
          <thead>
            <tr className="border-b border-[#D6DFE8] text-[#14213D]">
              <th scope="col" className="py-2 pr-3 font-semibold">Check</th>
              <th scope="col" className="py-2 px-3 font-semibold">Candidate A</th>
              <th scope="col" className="py-2 pl-3 font-semibold">Candidate B</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D6DFE8] text-[#3F4E69]">
            {rows.map((row) => (
              <tr key={row.criterion}>
                <th scope="row" className="py-2.5 pr-3 font-medium text-[#14213D] align-top whitespace-nowrap">
                  {row.criterion}
                </th>
                <td className="py-2.5 px-3 align-top">{row.journalA}</td>
                <td className="py-2.5 pl-3 align-top">{row.journalB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ExampleFrame>
  );
}

export function FormattingExample() {
  return (
    <ExampleFrame title="Thesis page before and after">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="border border-[#D6DFE8] bg-[#F3F6F9] p-4">
          <p className="text-[13px] font-semibold text-[#C8243B] mb-2">Before</p>
          <div className="bg-white border border-[#D6DFE8] p-3 text-[13px] leading-[1.45] text-[#3F4E69] space-y-2">
            <p className="font-sans font-bold uppercase tracking-wide text-[12px]">
              3.2 Model Formulation
            </p>
            <p>
              As shown in kumar 2019, the loss is written as L = 1/N sum(y_i - y_hat_i)^2 where N is sample size.
            </p>
            <p className="text-[11px] text-[#C8243B]">
              Irregular margins, inline raw equation, inconsistent citation style and unnumbered table caption.
            </p>
          </div>
        </div>

        <div className="border border-[#D6DFE8] bg-white p-4">
          <p className="text-[13px] font-semibold text-[#14213D] mb-2">After</p>
          <div className="border border-[#D6DFE8] p-4 font-serif text-[13.5px] leading-[1.6] text-[#14213D] space-y-2.5">
            <p className="font-semibold text-[14px]">3.2 Model formulation</p>
            <p>
              Following Kumar (2019), the mean squared error across <span className="italic">N</span> observations is defined as
            </p>
            <div className="flex items-center justify-between py-1 px-2 bg-[#F3F6F9] font-serif text-[13px]">
              <span className="italic">L = (1 / N) &Sigma; (y&#x1D62; &minus; &ycirc;&#x1D62;)&sup2;</span>
              <span className="tabular-nums not-italic text-[12px] text-[#3F4E69]">(3.4)</span>
            </div>
            <p className="font-sans text-[12px] text-[#3F4E69]">
              Matches university margins, numbered equations and BibTeX/APA citations.
            </p>
          </div>
        </div>
      </div>
    </ExampleFrame>
  );
}

export function VivaQuestionsExample() {
  const questions = [
    {
      q: 'Why did you choose a non-parametric trend test instead of ordinary least squares in Chapter 4?',
      note: 'Tests whether you can justify your assumption checks (skewness and autocorrelation) from memory.',
    },
    {
      q: 'If station coverage in the 1950s is sparser than in the 2000s, how could that affect your main finding?',
      note: 'Checks whether you understand your dataset limitations and sensitivity analyses.',
    },
    {
      q: 'Which single result in your thesis is genuinely new compared with the two papers you cite most in Chapter 2?',
      note: 'Examiners ask this to verify the exact boundary of your original contribution.',
    },
  ];

  return (
    <ExampleFrame title="Mock viva examiner questions">
      <ol className="divide-y divide-[#D6DFE8]">
        {questions.map((item, idx) => (
          <li key={idx} className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-7 flex items-start gap-2.5">
              <span className="font-serif font-semibold tabular-nums text-[#14213D] shrink-0">
                Q{idx + 1}.
              </span>
              <p className="font-serif text-[16px] leading-[1.6] text-[#14213D]">{item.q}</p>
            </div>
            <p className="md:col-span-5 text-[14px] leading-[1.55] text-[#C8243B] md:border-l md:border-[#D6DFE8] md:pl-4">
              {item.note}
            </p>
          </li>
        ))}
      </ol>
    </ExampleFrame>
  );
}

export function ServiceExampleById({ serviceId }: { serviceId: ServiceId }) {
  switch (serviceId) {
    case 'editing':
      return <EditingExample />;
    case 'similarity':
      return <SimilarityExample />;
    case 'analysis':
      return <DataAnalysisExample />;
    case 'journal':
      return <JournalChecklistExample />;
    case 'formatting':
      return <FormattingExample />;
    case 'guidance':
      return <VivaQuestionsExample />;
  }
}
