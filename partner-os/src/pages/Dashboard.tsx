import { PageHeader, Section, StatCard, Tooltip } from '../components/ui'
import { computeMetrics, formatJPY } from '../data/pipeline'
import { concepts } from '../data/concepts'

export default function Dashboard() {
  const m = computeMetrics()

  return (
    <>
      <PageHeader
        eyebrow="Operating overview"
        title="Partner Operating System — Japan"
        desc={
          <>
            A single operating view for building a repeatable partner revenue engine with Devin in Japan:
            partner enablement, target-account{' '}
            <Tooltip variant="wrap" text={concepts.interlock.full}>
              <span className="tip-trigger">interlock</span>
            </Tooltip>{' '}
            , and forecast discipline. All metrics are derived from the sample data.
          </>
        }
      />

      <Section title="Key metrics" desc="Derived from partner, account and opportunity sample data.">
        <div className="stat-grid">
          <StatCard label="Strategic partners" value={m.strategicPartners} sub="ULS, SHIFT, CTC, NTT DATA, Fujitsu" tone="strategy" />
          <StatCard label="Target accounts" value={m.targetAccounts} sub="Across finance, mfg, retail, public, software" tone="strategy" />
          <StatCard label="Active opportunities" value={m.activeOpportunities} sub="In discovery → PoV scoping" tone="strategy" />
          <StatCard
            label="Partner-sourced pipeline"
            value={formatJPY(m.partnerSourcedPipeline)}
            sub="Originated by partners"
            tone="strategy"
            info="Pipeline where the partner originated the opportunity."
          />
          <StatCard
            label="Partner-influenced pipeline"
            value={formatJPY(m.partnerInfluencedPipeline)}
            sub="Advanced with partner help"
            tone="enablement"
            info="Pipeline the partner materially helped advance but did not originate."
          />
          <StatCard label="High-risk opportunities" value={m.highRiskOpportunities} sub="Low forecast confidence" tone="risk" />
          <StatCard label="Next actions due this week" value={m.nextActionsDueThisWeek} sub="14–20 Jul 2026" tone="forecast" />
          <StatCard label="Avg. forecast confidence" value={m.averageForecastConfidence} sub={`${m.highConfidence} High · ${m.mediumConfidence} Med · ${m.lowConfidence} Low`} tone="forecast" />
        </div>
      </Section>

      <Section
        title="The three operating motions"
        desc="How this system turns partner relationships into repeatable, forecastable revenue."
      >
        <div className="motion-grid">
          <div className="motion-card m-strategy">
            <div className="m-num">MOTION 01</div>
            <div className="m-title">Repeatable partner revenue engine</div>
            <div className="m-desc">
              Strategic partners, shared target accounts and one use-case hypothesis per account — a repeatable
              motion instead of one-off deals. Tracked in Partner Profiles and Target Account Plans.
            </div>
          </div>
          <div className="motion-card m-enablement">
            <div className="m-num">MOTION 02</div>
            <div className="m-title">Partner onboarding + enablement</div>
            <div className="m-desc">
              Onboard and enable each partner to position Devin correctly, then turn that enablement into pipeline
              with the Use Case and Sales Play generators.
            </div>
          </div>
          <div className="motion-card m-forecast">
            <div className="m-num">MOTION 03</div>
            <div className="m-title">Sales interlock + forecast discipline</div>
            <div className="m-desc">
              Structure meetings and next actions, score forecast confidence, and run a weekly pipeline review so
              partner, account and technical teams stay interlocked.
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
