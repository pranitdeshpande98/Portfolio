/* How I work, each rule with the number that shows I actually work that way. Every receipt is measured in a
   project on this page or in its repository. */

type Receipt = { figure: string; what: string; source: string; href: string };
type Principle = { rule: string; why: string; receipts: Receipt[] };

const PRINCIPLES: Principle[] = [
  {
    rule: "Evals before prompts.",
    why: "A better prompt that quietly breaks an old answer is a regression. I write the test cases first and let them judge every change.",
    receipts: [
      { figure: "102 cases", what: "run in CI on every change to my HR agent", source: "Roost", href: "#evals" },
      { figure: "73.5% → 97.8%", what: "accuracy over three prompt versions, then confirmed on held-out cases", source: "Price Compliance Agents", href: "#projects" },
    ],
  },
  {
    rule: "The model explains. Code decides.",
    why: "Arithmetic, approvals and business rules run in plain code. The model is there to reason about why, and to say so in words.",
    receipts: [
      { figure: "100%", what: "of numbers in explanations match a tool result", source: "Price Compliance Agents", href: "#projects" },
      { figure: "0", what: "leave or pay calculations done by the model", source: "Roost", href: "#evals" },
    ],
  },
  {
    rule: "Attack it before anyone else does.",
    why: "Prompt injection, forged sign-ins, another customer's data, a hostile file. I write the attacks, run them in CI, and fix what gets through.",
    receipts: [
      { figure: "39 → 0", what: "attacks that got through, out of 134, before and after", source: "Price Compliance Agents", href: "#projects" },
      { figure: "100%", what: "of held-out prompt injections blocked", source: "Roost", href: "#evals" },
    ],
  },
  {
    rule: "A person approves anything that matters.",
    why: "Agents recommend. Sending, paying and approving wait for someone with the right role, and an approval can only be used once.",
    receipts: [
      { figure: "2 people", what: "must approve a price conclusion above $10,000", source: "Price Compliance Agents", href: "#projects" },
      { figure: "0", what: "actions Fuse takes without my approval, each run at most once", source: "Fuse", href: "#projects" },
    ],
  },
  {
    rule: "Ship it, then watch it.",
    why: "Done means running somewhere real with traces, logs and a way back. I deploy my own projects and keep them cheap.",
    receipts: [
      { figure: "3 apps", what: "on AWS: EC2 with HTTPS, and ECS Fargate built by GitHub Actions", source: "Roost, Fuse, Job Alerts", href: "#projects" },
      { figure: "~4,500", what: "employees using the HR assistant I run at work", source: "At work", href: "#systems" },
    ],
  },
  {
    rule: "Spend where it pays.",
    why: "The cheapest system that is still correct wins: a free scripted baseline before a paid model, plain SQL before a platform license.",
    receipts: [
      { figure: "$0.015", what: "model cost per analysed case", source: "Price Compliance Agents", href: "#projects" },
      { figure: "$80K", what: "a year saved by replacing a licensed integration platform", source: "At work", href: "#systems" },
    ],
  },
];

export default function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-title" className="border-t border-line py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-sm font-semibold text-data">Principles</p>
          <h2 id="principles-title" className="wider mt-2 text-4xl font-extrabold leading-[1.12] md:text-[3.2rem] md:leading-[1.12]">
            How I work, with receipts.
          </h2>
        </div>
        <p className="text-mute md:text-right">
          Six rules I hold to across AI and plain software. Each comes with a measured result from my own work.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PRINCIPLES.map((p) => (
          <article key={p.rule} className="flex flex-col rounded-2xl border border-line bg-panel">
            <div className="p-7 pb-6">
              <h3 className="wide text-[1.45rem] font-bold leading-snug">{p.rule}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-mute">{p.why}</p>
            </div>
            <ul className="mt-auto space-y-4 border-t border-dashed border-line px-7 py-5 font-mono" aria-label="Receipts">
              {p.receipts.map((r) => (
                <li key={r.figure + r.what}>
                  <p className="flex items-baseline justify-between gap-3">
                    <span className="text-[17px] font-semibold text-ok">{r.figure}</span>
                    <a href={r.href} className="shrink-0 text-[12px] text-volt underline-offset-4 hover:text-snow hover:underline">
                      {r.source}
                    </a>
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-mute">{r.what}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
