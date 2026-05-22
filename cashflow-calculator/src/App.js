import { useState, useMemo } from "react";

const fmt = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
const fmtPct = (n) => `${n.toFixed(2)}%`;

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=Syne:wght@400;600;700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0d0d0d;
    --surface: #161616;
    --border: #2a2a2a;
    --accent: #c6f135;
    --accent2: #f1c435;
    --text: #f0ede6;
    --muted: #666;
    --danger: #ff5c5c;
  }

  body { background: var(--bg); }

  .wrap {
    min-height: 100vh;
    background: var(--bg);
    background-image: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(198,241,53,0.07) 0%, transparent 60%);
    font-family: 'Syne', sans-serif;
    color: var(--text);
    padding-bottom: 80px;
  }

  .hero {
    padding: 48px 32px 36px;
    border-bottom: 1px solid var(--border);
    position: relative;
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    top: -60px; right: -60px;
    width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(198,241,53,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .hero-eyebrow {
    font-size: 10px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 10px;
    font-weight: 600;
  }

  .hero-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(32px, 6vw, 52px);
    line-height: 1.05;
    color: var(--text);
    font-weight: 400;
  }

  .hero-title em {
    font-style: italic;
    color: var(--accent);
  }

  .hero-sub {
    margin-top: 10px;
    font-size: 13px;
    color: var(--muted);
    letter-spacing: 0.02em;
  }

  .metrics-bar {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-bottom: 1px solid var(--border);
  }

  .metric-cell {
    padding: 20px 24px;
    border-right: 1px solid var(--border);
    transition: background 0.2s;
  }

  .metric-cell:last-child { border-right: none; }
  .metric-cell:hover { background: rgba(255,255,255,0.02); }

  .metric-label {
    font-size: 9px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 6px;
    font-weight: 700;
  }

  .metric-value {
    font-family: 'DM Serif Display', serif;
    font-size: 26px;
    line-height: 1;
  }

  .metric-sub {
    font-size: 10px;
    color: var(--muted);
    margin-top: 4px;
    font-family: 'DM Mono', monospace;
  }

  .main {
    display: grid;
    grid-template-columns: 1fr 1fr;
    max-width: 900px;
    margin: 0 auto;
    padding: 36px 24px 0;
    gap: 32px;
  }

  .col-title {
    font-size: 9px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 20px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .col-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  .input-group { margin-bottom: 28px; }

  .group-label {
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 12px;
    font-weight: 700;
  }

  .field { margin-bottom: 10px; }

  .field-label {
    font-size: 11px;
    color: var(--muted);
    margin-bottom: 5px;
    font-weight: 600;
    letter-spacing: 0.04em;
  }

  .field-row {
    display: flex;
    align-items: center;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 6px;
    overflow: hidden;
    transition: border-color 0.15s;
  }

  .field-row:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 2px rgba(198,241,53,0.08);
  }

  .field-pre, .field-suf {
    padding: 0 10px;
    font-size: 13px;
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    background: rgba(255,255,255,0.03);
    align-self: stretch;
    display: flex;
    align-items: center;
    border-right: 1px solid var(--border);
    user-select: none;
  }

  .field-suf { border-right: none; border-left: 1px solid var(--border); }

  .field-row input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    padding: 10px 12px;
    font-size: 14px;
    font-family: 'DM Mono', monospace;
    color: var(--text);
    min-width: 0;
  }

  .field-hint {
    font-size: 10px;
    color: #444;
    margin-top: 3px;
    font-family: 'DM Mono', monospace;
  }

  .results-panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
  }

  .results-header {
    padding: 14px 18px;
    border-bottom: 1px solid var(--border);
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    font-weight: 700;
    background: rgba(255,255,255,0.02);
  }

  .result-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 9px 18px;
    border-bottom: 1px solid rgba(42,42,42,0.6);
    transition: background 0.1s;
  }

  .result-row:hover { background: rgba(255,255,255,0.015); }
  .result-row:last-child { border-bottom: none; }

  .result-label { font-size: 12px; color: var(--muted); }
  .result-label.indent { padding-left: 14px; font-size: 11px; color: #444; }

  .result-val {
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    color: var(--text);
    font-weight: 500;
  }

  .result-val.bold { font-weight: 700; color: #ccc; }

  .cashflow-block {
    margin: 8px;
    border-radius: 8px;
    padding: 16px 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .cashflow-block.positive { background: rgba(198,241,53,0.08); border: 1px solid rgba(198,241,53,0.2); }
  .cashflow-block.negative { background: rgba(255,92,92,0.08); border: 1px solid rgba(255,92,92,0.2); }

  .cf-label { font-size: 11px; color: var(--muted); font-weight: 600; letter-spacing: 0.06em; }
  .cf-value { font-family: 'DM Serif Display', serif; font-size: 28px; }
  .cf-value.positive { color: var(--accent); }
  .cf-value.negative { color: var(--danger); }

  .stats-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px;
    background: var(--border);
  }

  .stat-cell { background: var(--surface); padding: 14px 18px; }
  .stat-label { font-size: 10px; color: #444; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 4px; }
  .stat-value { font-family: 'DM Mono', monospace; font-size: 16px; font-weight: 500; }

  @media (max-width: 600px) {
    .main { grid-template-columns: 1fr; }
    .metrics-bar { grid-template-columns: 1fr 1fr; }
    .metric-cell:nth-child(2) { border-right: none; }
  }
`;

const InputField = ({ label, value, onChange, pre = "$", suf = "", hint }) => (
  <div className="field">
    <div className="field-label">{label}</div>
    <div className="field-row">
      {pre && <div className="field-pre">{pre}</div>}
      <input type="number" value={value} onChange={e => onChange(e.target.value)} />
      {suf && <div className="field-suf">{suf}</div>}
    </div>
    {hint && <div className="field-hint">{hint}</div>}
  </div>
);

export default function App() {
  const [p, setP] = useState({
    purchasePrice: 350000, downPct: 20, interestRate: 7.25, loanTermYears: 30,
    monthlyRent: 2400, vacancyPct: 5,
    propertyTax: 4200, insurance: 1200, hoa: 0, maintenance: 200,
    propertyMgmtPct: 8, otherExpenses: 0,
    closingCosts: 8000, initialRepairs: 5000,
  });

  const set = k => v => setP(prev => ({ ...prev, [k]: parseFloat(v) || 0 }));

  const c = useMemo(() => {
    const downAmt = p.purchasePrice * (p.downPct / 100);
    const loanAmt = p.purchasePrice - downAmt;
    const mr = p.interestRate / 100 / 12;
    const n = p.loanTermYears * 12;
    const mortgage = loanAmt > 0 && mr > 0
      ? loanAmt * (mr * Math.pow(1 + mr, n)) / (Math.pow(1 + mr, n) - 1)
      : loanAmt / n;
    const gross = p.monthlyRent;
    const vacancy = gross * (p.vacancyPct / 100);
    const effective = gross - vacancy;
    const mgmt = effective * (p.propertyMgmtPct / 100);
    const opex = p.propertyTax / 12 + p.insurance / 12 + p.hoa + p.maintenance + mgmt + p.otherExpenses / 12;
    const noi = effective - opex;
    const cashFlow = noi - mortgage;
    const totalInvested = downAmt + p.closingCosts + p.initialRepairs;
    const cocr = totalInvested > 0 ? (cashFlow * 12 / totalInvested) * 100 : 0;
    const capRate = p.purchasePrice > 0 ? (noi * 12 / p.purchasePrice) * 100 : 0;
    const dscr = mortgage > 0 ? noi / mortgage : 0;
    const grm = p.monthlyRent > 0 ? p.purchasePrice / (p.monthlyRent * 12) : 0;
    return { downAmt, loanAmt, mortgage, gross, vacancy, effective, mgmt, opex, noi, cashFlow, totalInvested, cocr, capRate, dscr, grm };
  }, [p]);

  const pos = c.cashFlow >= 0;

  return (
    <>
      <style>{styles}</style>
      <div className="wrap">
        <div className="hero">
          <div className="hero-eyebrow">↗ Real Estate Investor Toolkit</div>
          <h1 className="hero-title">Property<br /><em>Cash Flow</em> Analysis</h1>
          <p className="hero-sub">Plug in your numbers. Know your deal instantly.</p>
        </div>

        <div className="metrics-bar">
          {[
            { label: "Monthly Cash Flow", value: fmt(c.cashFlow), color: pos ? "var(--accent)" : "var(--danger)", sub: `${fmt(c.cashFlow * 12)} / year` },
            { label: "Cash-on-Cash Return", value: fmtPct(c.cocr), color: c.cocr >= 6 ? "var(--accent)" : c.cocr >= 3 ? "var(--accent2)" : "var(--danger)", sub: `on ${fmt(c.totalInvested)} invested` },
            { label: "Cap Rate", value: fmtPct(c.capRate), color: "var(--text)", sub: "unlevered return" },
            { label: "DSCR", value: c.dscr.toFixed(2) + "x", color: c.dscr >= 1.25 ? "var(--accent)" : c.dscr >= 1 ? "var(--accent2)" : "var(--danger)", sub: c.dscr >= 1.25 ? "strong coverage" : c.dscr >= 1 ? "minimal coverage" : "cash negative" },
          ].map(m => (
            <div key={m.label} className="metric-cell">
              <div className="metric-label">{m.label}</div>
              <div className="metric-value" style={{ color: m.color }}>{m.value}</div>
              <div className="metric-sub">{m.sub}</div>
            </div>
          ))}
        </div>

        <div className="main">
          <div>
            <div className="col-title">Inputs</div>
            <div className="input-group">
              <div className="group-label">Purchase</div>
              <InputField label="Purchase Price" value={p.purchasePrice} onChange={set("purchasePrice")} />
              <InputField label="Down Payment" value={p.downPct} onChange={set("downPct")} pre="%" hint={`= ${fmt(c.downAmt)}`} />
              <InputField label="Interest Rate" value={p.interestRate} onChange={set("interestRate")} pre="%" />
              <InputField label="Loan Term" value={p.loanTermYears} onChange={set("loanTermYears")} pre="" suf="yrs" />
            </div>
            <div className="input-group">
              <div className="group-label">Income</div>
              <InputField label="Monthly Rent" value={p.monthlyRent} onChange={set("monthlyRent")} />
              <InputField label="Vacancy Rate" value={p.vacancyPct} onChange={set("vacancyPct")} pre="%" hint={`= ${fmt(c.vacancy)}/mo loss`} />
            </div>
            <div className="input-group">
              <div className="group-label">Expenses</div>
              <InputField label="Property Tax" value={p.propertyTax} onChange={set("propertyTax")} suf="/yr" hint={`= ${fmt(p.propertyTax / 12)}/mo`} />
              <InputField label="Insurance" value={p.insurance} onChange={set("insurance")} suf="/yr" hint={`= ${fmt(p.insurance / 12)}/mo`} />
              <InputField label="HOA" value={p.hoa} onChange={set("hoa")} suf="/mo" />
              <InputField label="Maintenance" value={p.maintenance} onChange={set("maintenance")} suf="/mo" />
              <InputField label="Property Mgmt" value={p.propertyMgmtPct} onChange={set("propertyMgmtPct")} pre="%" hint={`= ${fmt(c.mgmt)}/mo`} />
              <InputField label="Other Annual" value={p.otherExpenses} onChange={set("otherExpenses")} suf="/yr" />
            </div>
            <div className="input-group">
              <div className="group-label">Upfront</div>
              <InputField label="Closing Costs" value={p.closingCosts} onChange={set("closingCosts")} />
              <InputField label="Initial Repairs" value={p.initialRepairs} onChange={set("initialRepairs")} />
            </div>
          </div>

          <div>
            <div className="col-title">Results</div>
            <div className={`cashflow-block ${pos ? "positive" : "negative"}`}>
              <div>
                <div className="cf-label">NET MONTHLY CASH FLOW</div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>after all expenses + mortgage</div>
              </div>
              <div className={`cf-value ${pos ? "positive" : "negative"}`}>{fmt(c.cashFlow)}</div>
            </div>

            <div className="results-panel" style={{ marginTop: 16 }}>
              <div className="results-header">Monthly Breakdown</div>
              <div className="result-row">
                <span className="result-label">Gross Rent</span>
                <span className="result-val">{fmt(c.gross)}</span>
              </div>
              <div className="result-row">
                <span className="result-label indent">− Vacancy ({p.vacancyPct}%)</span>
                <span className="result-val" style={{ color: "#555" }}>−{fmt(c.vacancy)}</span>
              </div>
              <div className="result-row">
                <span className="result-label">Effective Rent</span>
                <span className="result-val bold">{fmt(c.effective)}</span>
              </div>
              <div className="result-row">
                <span className="result-label indent">− Operating Expenses</span>
                <span className="result-val" style={{ color: "#555" }}>−{fmt(c.opex)}</span>
              </div>
              <div className="result-row">
                <span className="result-label">NOI</span>
                <span className="result-val bold">{fmt(c.noi)}</span>
              </div>
              <div className="result-row">
                <span className="result-label indent">− Mortgage (P&I)</span>
                <span className="result-val" style={{ color: "#555" }}>−{fmt(c.mortgage)}</span>
              </div>
              <div className="result-row">
                <span className="result-label" style={{ fontWeight: 700, color: "var(--text)" }}>Annual Cash Flow</span>
                <span className="result-val bold" style={{ color: pos ? "var(--accent)" : "var(--danger)" }}>{fmt(c.cashFlow * 12)}</span>
              </div>
            </div>

            <div className="stats-grid" style={{ marginTop: 16, borderRadius: 10, overflow: "hidden", border: "1px solid var(--border)" }}>
              {[
                ["Loan Amount", fmt(c.loanAmt)],
                ["P&I Payment", fmt(c.mortgage) + "/mo"],
                ["Total Invested", fmt(c.totalInvested)],
                ["GRM", c.grm.toFixed(1) + "x"],
              ].map(([l, v]) => (
                <div key={l} className="stat-cell">
                  <div className="stat-label">{l}</div>
                  <div className="stat-value">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
