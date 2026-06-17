import { useState, useCallback } from 'react'
import './App.css'

/* ── Icons (inline SVG components) ── */
const IconReceipt = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 7 4 4 20 4 20 7"/>
    <line x1="9" y1="14" x2="15" y2="14"/>
    <line x1="9" y1="11" x2="15" y2="11"/>
    <rect x="4" y="7" width="16" height="13" rx="2"/>
    <line x1="4" y1="20" x2="20" y2="20"/>
    <path d="M4 20 L8 24 L12 20 L16 24 L20 20"/>
  </svg>
)

const IconUsers = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)

const IconPercent = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="5" x2="5" y2="19"/>
    <circle cx="6.5" cy="6.5" r="2.5"/>
    <circle cx="17.5" cy="17.5" r="2.5"/>
  </svg>
)

const IconDollar = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
)

const IconStar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)

const IconArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
)

const IconPerson = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </svg>
)

const IconMail = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

/* ── Preset tip options ── */
const TIP_PRESETS = [0, 5, 10, 15, 18, 20, 25]

/* ── Format currency ── */
const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(n)

/* ── Main App ── */
export default function App() {
  const [billAmount, setBillAmount] = useState('')
  const [numPeople, setNumPeople] = useState('')
  const [tipPercent, setTipPercent] = useState(15)
  const [customTip, setCustomTip] = useState('')
  const [isCustomTip, setIsCustomTip] = useState(false)
  const [calculated, setCalculated] = useState(false)
  const [animResult, setAnimResult] = useState(false)

  /* Derive effective tip */
  const effectiveTip = isCustomTip ? (parseFloat(customTip) || 0) : tipPercent

  /* Compute values */
  const bill = parseFloat(billAmount) || 0
  const people = parseInt(numPeople, 10) || 0
  const tipAmount = bill * (effectiveTip / 100)
  const totalAmount = bill + tipAmount
  const perPerson = people > 0 ? totalAmount / people : 0
  const perPersonTip = people > 0 ? tipAmount / people : 0
  const perPersonBill = people > 0 ? bill / people : 0

  const isValid = bill > 0 && people > 0 && people <= 500

  /* Calculate handler */
  const handleCalculate = useCallback(() => {
    if (!isValid) return
    setAnimResult(false)
    setCalculated(true)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimResult(true))
    })
  }, [isValid])

  const handleReset = () => {
    setBillAmount('')
    setNumPeople('')
    setTipPercent(15)
    setCustomTip('')
    setIsCustomTip(false)
    setCalculated(false)
    setAnimResult(false)
  }

  const handleTipPreset = (val) => {
    setTipPercent(val)
    setIsCustomTip(false)
    setCustomTip('')
  }

  const handleCustomTip = (val) => {
    setCustomTip(val)
    setIsCustomTip(true)
  }

  /* Keyboard Enter submit */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && isValid) handleCalculate()
  }

  return (
    <div className="app-wrapper">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-badge">
          <IconStar /> &nbsp;Smart Bill Splitter
        </div>
        <h1 className="app-title">
          Split<span className="title-accent">-the-</span>Bill
        </h1>
        <p className="app-subtitle">
          Effortlessly divide bills & tips among friends, colleagues, or family
        </p>
        <div className="author-info">
          <div className="author-card">
            <div className="author-avatar">RK</div>
            <div className="author-details">
              <span className="author-name">Rajam Keerthana</span>
              <a href="mailto:rajamkeerthana11@gmail.com" className="author-email">
                <IconMail />
                rajamkeerthana11@gmail.com
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main card ── */}
      <main className="main-content">
        <div className="calculator-grid">

          {/* ── INPUT PANEL ── */}
          <section className="panel input-panel">
            <div className="panel-header">
              <div className="panel-icon">
                <IconReceipt />
              </div>
              <div>
                <h2 className="panel-title">Bill Details</h2>
                <p className="panel-desc">Enter your bill information below</p>
              </div>
            </div>

            <div className="form-fields">
              {/* Bill Amount */}
              <div className="field-group">
                <label htmlFor="bill-amount" className="field-label">
                  Total Bill Amount
                </label>
                <div className="input-wrapper">
                  <span className="input-icon"><IconDollar /></span>
                  <input
                    id="bill-amount"
                    type="number"
                    className="field-input"
                    placeholder="0.00"
                    value={billAmount}
                    onChange={e => setBillAmount(e.target.value)}
                    onKeyDown={handleKeyDown}
                    min="0"
                    step="0.01"
                  />
                </div>
                {bill < 0 && <span className="field-error">Please enter a positive amount</span>}
              </div>

              {/* Number of People */}
              <div className="field-group">
                <label htmlFor="num-people" className="field-label">
                  Number of People
                </label>
                <div className="input-wrapper">
                  <span className="input-icon"><IconUsers /></span>
                  <input
                    id="num-people"
                    type="number"
                    className="field-input"
                    placeholder="2"
                    value={numPeople}
                    onChange={e => setNumPeople(e.target.value)}
                    onKeyDown={handleKeyDown}
                    min="1"
                    max="500"
                    step="1"
                  />
                </div>
                {numPeople && (parseInt(numPeople) < 1 || parseInt(numPeople) > 500) && (
                  <span className="field-error">Enter a number between 1 and 500</span>
                )}
              </div>

              {/* Tip Percentage */}
              <div className="field-group">
                <label className="field-label">Tip Percentage</label>
                <div className="tip-presets">
                  {TIP_PRESETS.map(p => (
                    <button
                      key={p}
                      id={`tip-${p}`}
                      className={`tip-btn ${!isCustomTip && tipPercent === p ? 'tip-btn--active' : ''}`}
                      onClick={() => handleTipPreset(p)}
                      type="button"
                    >
                      {p}%
                    </button>
                  ))}
                </div>
                <div className="input-wrapper" style={{ marginTop: '0.75rem' }}>
                  <span className="input-icon"><IconPercent /></span>
                  <input
                    id="custom-tip"
                    type="number"
                    className={`field-input ${isCustomTip ? 'field-input--active' : ''}`}
                    placeholder="Custom tip %"
                    value={customTip}
                    onChange={e => handleCustomTip(e.target.value)}
                    onKeyDown={handleKeyDown}
                    min="0"
                    max="100"
                    step="0.1"
                  />
                </div>
                <div className="tip-display">
                  Tip: <strong>{effectiveTip}%</strong>
                  {bill > 0 && <span className="tip-amount-preview"> → {fmt(tipAmount)}</span>}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="actions">
              <button
                id="calculate-btn"
                className="btn btn-primary"
                onClick={handleCalculate}
                disabled={!isValid}
                type="button"
              >
                Calculate Split
                <span className="btn-icon"><IconArrowRight /></span>
              </button>
              <button
                id="reset-btn"
                className="btn btn-ghost"
                onClick={handleReset}
                type="button"
              >
                Reset
              </button>
            </div>
          </section>

          {/* ── RESULTS PANEL ── */}
          <section className={`panel results-panel ${calculated ? 'results-panel--visible' : ''}`}>
            {!calculated ? (
              <div className="results-placeholder">
                <div className="placeholder-icon">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
                    <rect x="2" y="3" width="20" height="14" rx="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/>
                    <line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                </div>
                <p className="placeholder-text">Your split breakdown<br/>will appear here</p>
                <p className="placeholder-hint">Fill in the details and click "Calculate Split"</p>
              </div>
            ) : (
              <div className={`results-content ${animResult ? 'results-content--anim' : ''}`}>
                <div className="results-header">
                  <h2 className="panel-title">Breakdown</h2>
                  <div className="people-badge">
                    <IconPerson />
                    <span>{people} {people === 1 ? 'Person' : 'People'}</span>
                  </div>
                </div>

                {/* Hero — Per Person */}
                <div className="hero-result">
                  <div className="hero-label">Each Person Pays</div>
                  <div className="hero-amount">{fmt(perPerson)}</div>
                  <div className="hero-sub">Total split equally among {people} {people === 1 ? 'person' : 'people'}</div>
                </div>

                {/* Breakdown rows */}
                <div className="breakdown-list">
                  <div className="breakdown-row">
                    <span className="breakdown-label">
                      <span className="breakdown-dot breakdown-dot--blue"></span>
                      Bill Total
                    </span>
                    <span className="breakdown-value">{fmt(bill)}</span>
                  </div>
                  <div className="breakdown-row">
                    <span className="breakdown-label">
                      <span className="breakdown-dot breakdown-dot--cyan"></span>
                      Tip ({effectiveTip}%)
                    </span>
                    <span className="breakdown-value">{fmt(tipAmount)}</span>
                  </div>
                  <div className="breakdown-divider" />
                  <div className="breakdown-row breakdown-row--total">
                    <span className="breakdown-label">
                      <span className="breakdown-dot breakdown-dot--purple"></span>
                      Grand Total
                    </span>
                    <span className="breakdown-value breakdown-value--total">{fmt(totalAmount)}</span>
                  </div>
                </div>

                {/* Per person detail */}
                <div className="per-person-detail">
                  <div className="detail-title">Per Person Detail</div>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <span className="detail-label">Bill Share</span>
                      <span className="detail-val detail-val--blue">{fmt(perPersonBill)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Tip Share</span>
                      <span className="detail-val detail-val--cyan">{fmt(perPersonTip)}</span>
                    </div>
                    <div className="detail-item detail-item--highlight">
                      <span className="detail-label">You Owe</span>
                      <span className="detail-val detail-val--green">{fmt(perPerson)}</span>
                    </div>
                  </div>
                </div>

                {/* Individual cards */}
                {people <= 10 && (
                  <div className="person-cards">
                    <div className="person-cards-title">Each Person's Share</div>
                    <div className="person-cards-grid">
                      {Array.from({ length: people }, (_, i) => (
                        <div key={i} className="person-card" style={{ animationDelay: `${i * 60}ms` }}>
                          <div className="person-card-avatar">P{i + 1}</div>
                          <div className="person-card-amount">{fmt(perPerson)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* ── CTA Button ── */}
        <div className="cta-section">
          <a
            id="digital-heroes-btn"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button"
          >
            <span className="cta-star"><IconStar /></span>
            Built for Digital Heroes
            <span className="cta-arrow"><IconArrowRight /></span>
          </a>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">$</span>
            <span>Split-the-Bill Calculator</span>
          </div>
          <div className="footer-divider" />
          <div className="footer-credit">
            Built by&nbsp;
            <span className="footer-name">Rajam Keertha</span>
            &nbsp;·&nbsp;
            <a href="mailto:keerthana9100@gmail.com" className="footer-email">
              keerthana9100@gmail.com
            </a>
          </div>
          <div className="footer-divider" />
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Digital Heroes Co ↗
          </a>
        </div>
      </footer>
    </div>
  )
}
