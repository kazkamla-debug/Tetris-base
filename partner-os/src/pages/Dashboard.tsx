import { PageHeader, Section, StatCard, Tooltip } from '../components/ui'
import { useMetrics, formatJPY } from '../data/pipeline'
import { useConceptMap } from '../data/concepts'
import { useI18n } from '../i18n/core'

export default function Dashboard() {
  const { t } = useI18n()
  const m = useMetrics()
  const concepts = useConceptMap()

  return (
    <>
      <PageHeader
        eyebrow={t('dash.eyebrow')}
        title={t('dash.title')}
        desc={
          <>
            {t('dash.desc.a')}
            <Tooltip variant="wrap" text={concepts.interlock.full}>
              <span className="tip-trigger">{t('dash.desc.interlock')}</span>
            </Tooltip>
            {t('dash.desc.b')}
          </>
        }
      />

      <Section title={t('dash.metrics')} desc={t('dash.metrics.desc')}>
        <div className="stat-grid">
          <StatCard label={t('dash.stat.partners')} value={m.strategicPartners} sub={t('dash.stat.partners.sub')} tone="strategy" />
          <StatCard label={t('dash.stat.accounts')} value={m.targetAccounts} sub={t('dash.stat.accounts.sub')} tone="strategy" />
          <StatCard label={t('dash.stat.opps')} value={m.activeOpportunities} sub={t('dash.stat.opps.sub')} tone="strategy" />
          <StatCard
            label={t('dash.stat.sourced')}
            value={formatJPY(m.partnerSourcedPipeline)}
            sub={t('dash.stat.sourced.sub')}
            tone="strategy"
            info={t('dash.stat.sourced.info')}
          />
          <StatCard
            label={t('dash.stat.influenced')}
            value={formatJPY(m.partnerInfluencedPipeline)}
            sub={t('dash.stat.influenced.sub')}
            tone="enablement"
            info={t('dash.stat.influenced.info')}
          />
          <StatCard label={t('dash.stat.highRisk')} value={m.highRiskOpportunities} sub={t('dash.stat.highRisk.sub')} tone="risk" />
          <StatCard label={t('dash.stat.due')} value={m.nextActionsDueThisWeek} sub={t('dash.stat.due.sub')} tone="forecast" />
          <StatCard
            label={t('dash.stat.avg')}
            value={m.averageForecastConfidence}
            sub={`${m.highConfidence} ${t('conf.High')} · ${m.mediumConfidence} ${t('conf.Medium')} · ${m.lowConfidence} ${t('conf.Low')}`}
            tone="forecast"
          />
        </div>
      </Section>

      <Section title={t('dash.motions')} desc={t('dash.motions.desc')}>
        <div className="motion-grid">
          <div className="motion-card m-strategy">
            <div className="m-num">{t('motion.num')} 01</div>
            <div className="m-title">{t('dash.m1.title')}</div>
            <div className="m-desc">{t('dash.m1.desc')}</div>
          </div>
          <div className="motion-card m-enablement">
            <div className="m-num">{t('motion.num')} 02</div>
            <div className="m-title">{t('dash.m2.title')}</div>
            <div className="m-desc">{t('dash.m2.desc')}</div>
          </div>
          <div className="motion-card m-forecast">
            <div className="m-num">{t('motion.num')} 03</div>
            <div className="m-title">{t('dash.m3.title')}</div>
            <div className="m-desc">{t('dash.m3.desc')}</div>
          </div>
        </div>
      </Section>
    </>
  )
}
