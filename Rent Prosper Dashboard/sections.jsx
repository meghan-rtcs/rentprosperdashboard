/* Sections of the dashboard */

const { useState: uS, useEffect: uE, useMemo: uM } = React;

// =================== Top stats strip ===================
function TopStrip({ data, prevData, onDrill }) {
  const d = data.delinquency;
  const v = data.vacancy;
  const a = data.applications;
  const r = data.renewals;

  const delinqDelta = ((d.total_amount - d.prior_total_amount) / d.prior_total_amount) * 100;
  const vacancyRate = (v.unrented / v.total_units) * 100;
  const occupancyRate = 100 - vacancyRate;
  const denialRate = a.total ? (a.denied / a.total) * 100 : 0;

  return (
    <div className="stats-strip">
      <StatCard
        label="Total Delinquent"
        value={fmt.money(d.total_amount, { cents: false })}
        sub={`${d.total_tenants} tenants flagged`}
        deltaPct={delinqDelta}
        deltaInverted={true}
        accentColor="#c44a4a"
        sparkData={window.RP_DATA.TREND_7}
        sparkColor="#c44a4a"
        alert={d.total_tenants >= 10}
        onClick={() => onDrill('delinquency')}
      />
      <StatCard
        label="Occupancy"
        value={`${occupancyRate.toFixed(1)}%`}
        sub={`${v.unrented} unrented of ${v.total_units}`}
        deltaPct={0.6}
        deltaInverted={false}
        accentColor="#2f9e6e"
        sparkData={window.RP_DATA.VACANCY_TREND.map(x => 100 - (x / v.total_units) * 100)}
        sparkColor="#2f9e6e"
        onClick={() => onDrill('vacancy')}
      />
      <StatCard
        label="Applications"
        value={fmt.num(a.total)}
        sub={`${a.approved} approved · ${denialRate.toFixed(0)}% denied`}
        deltaPct={12.4}
        deltaInverted={false}
        accentColor="#1fa0e5"
        sparkData={[3, 5, 4, 7, 6, 8, 9, 11, 10, 12, 13, 11, 14, 15]}
        onClick={() => onDrill('applications')}
      />
      <StatCard
        label="Renewals Outstanding"
        value={fmt.num(r.outstanding)}
        sub={`${r.expiring} expiring · ${r.notice_given} notice given`}
        deltaPct={-3.2}
        deltaInverted={true}
        accentColor="#d49a2a"
        sparkData={[12, 14, 13, 16, 15, 17, 18, 17, 16, 15, 17, 18, 17, 17]}
        sparkColor="#d49a2a"
        onClick={() => onDrill('renewals')}
      />
    </div>
  );
}

// =================== Delinquency card ===================
function DelinquencySection({ data, onDrill }) {
  const d = data.delinquency;
  const total = (d.d0_30 || 0) + d.d30_60 + d.d60_90 + d.d90;
  const pct0 = ((d.d0_30 || 0) / total) * 100;
  const pct30 = (d.d30_60 / total) * 100;
  const pct60 = (d.d60_90 / total) * 100;
  const pct90 = (d.d90 / total) * 100;

  return (
    <SectionCard title="Delinquency as of today" accent="#c44a4a" onExpand={() => onDrill('delinquency')}>
      <div className="aging-legend">
        <span><i className="swatch" style={{ background: '#9ec9e8' }}/>0–30 days</span>
        <span><i className="swatch" style={{ background: '#f3c668' }}/>30–60 days</span>
        <span><i className="swatch" style={{ background: '#e89148' }}/>60–90 days</span>
        <span><i className="swatch" style={{ background: '#c44a4a' }}/>90+ days</span>
      </div>
      <div className="aging-bar-wrap" title="Delinquency aging breakdown">
        <div className="aging-seg" style={{ width: `${pct0}%`, background: '#9ec9e8' }}/>
        <div className="aging-seg s30" style={{ width: `${pct30}%` }}/>
        <div className="aging-seg s60" style={{ width: `${pct60}%` }}/>
        <div className="aging-seg s90" style={{ width: `${pct90}%` }}/>
      </div>

      <div className="metric-list">
        <MetricRow
          name="Total Delinquent Tenants"
          glyph={Icon.user()}
          value={fmt.num(d.total_tenants)}
          flagged={d.total_tenants >= 10}
          onClick={() => onDrill('delinquency')}
        />
        <MetricRow
          name="Total Delinquent Amount"
          glyph={Icon.warn()}
          glyphTone="bad"
          value={fmt.money(d.total_amount, { cents: true })}
          flagged
          onClick={() => onDrill('delinquency')}
        />

        <SubheadRow name="Aging buckets"/>
        <MetricRow name="0–30 Day Delinquencies" value={fmt.money(d.d0_30 || 0, { cents: true })}/>
        <MetricRow name="30–60 Day Delinquencies" value={fmt.money(d.d30_60, { cents: true })}/>
        <MetricRow name="60–90 Day Delinquencies" value={fmt.money(d.d60_90, { cents: true })}/>
        <MetricRow name="90+ Day Delinquencies" value={fmt.money(d.d90, { cents: true })}/>

        <SubheadRow name="Eviction & adjustments"/>
        <MetricRow
          name="Evictions in Progress"
          glyph={Icon.warn()}
          glyphTone="bad"
          value={fmt.num(d.evictions_count)}
          flagged={d.evictions_count > 0}
        />
        <MetricRow name="Total Eviction Amount" value={fmt.money(d.eviction_amount, { cents: false })}/>
        <MetricRow name="Total Delinquent Subsidy Amount" value={fmt.money(d.subsidy_amount, { cents: false })}/>
        <MetricRow
          name="Net (Pursuing) Delinquency"
          value={fmt.money(d.net_pursuing, { cents: true })}
          sub="Total − Eviction − Subsidy"
        />
      </div>
    </SectionCard>
  );
}

// =================== Vacancy ===================
function VacancySection({ data, onDrill }) {
  const v = data.vacancy;
  const occupied = v.total_units - v.unrented;
  const occupancy = (occupied / v.total_units) * 100;

  const segments = [
    { value: occupied, color: '#1fa0e5', label: 'Occupied' },
    { value: v.ready, color: '#2f9e6e', label: 'Ready' },
    { value: v.ready_30, color: '#d49a2a', label: 'Ready 30+' },
    { value: v.unrented_60, color: '#c44a4a', label: 'Unrented 60+' },
    { value: Math.max(0, v.unrented - v.ready - v.ready_30 - v.unrented_60), color: '#9aa3ad', label: 'Turnover' },
  ];

  return (
    <SectionCard title="Vacancy as of today" accent="#1fa0e5" onExpand={() => onDrill('vacancy')}>
      <div className="vacancy-stats">
        <div className="donut-wrap">
          <Donut segments={segments} size={200} stroke={22}/>
          <div className="donut-center">
            <div className="big tabular">{occupancy.toFixed(1)}%</div>
            <div className="small">Occupied</div>
          </div>
        </div>
        <div className="funnel">
          {segments.map((s, i) => (
            <div className="funnel-row" key={i}>
              <div className="label-line">
                <span className="swatch" style={{ background: s.color }}/>
                {s.label}
              </div>
              <div className="val">{fmt.num(s.value)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="metric-list">
        <MetricRow name="Total Vacant Units" glyph={Icon.building()} value={fmt.num(v.vacant_units)} onClick={() => onDrill('vacancy')}/>
        <MetricRow name="Total Vacant Rented" value={fmt.num(v.rented_vacant)} sub="Leased but not yet moved in"/>
        <MetricRow name="Total Vacant Unrented" value={fmt.num(v.unrented)} flagged={v.unrented_60 > 0}/>
        <MetricRow name="# Vacant Unrented 60+ Days" value={fmt.num(v.unrented_60)} flagged={v.unrented_60 > 0} glyph={Icon.warn()} glyphTone="bad"/>
        <MetricRow name="# Vacant Unrented READY" value={fmt.num(v.ready)}/>
        <MetricRow name="# Vacant READY 30+ Days" value={fmt.num(v.ready_30)} flagged={v.ready_30 > 0}/>
        <MetricRow name="Avg. Days Vacant–Unrented (Ready→Move-in)" value={`${v.avg_days_vacant_ready.toFixed(1)} days`}/>
        <MetricRow name="Units Posted to Website" glyph={Icon.tag()} value={`${v.posted_to_website} / ${v.unrented}`}/>
        <MetricRow
          name="Units Not Included in Metrics"
          sub="Custom field “Include in Performance Metrics” = No"
          glyph={Icon.warn()}
          glyphTone="warn"
          value={fmt.num(v.excluded_units || 0)}
          onClick={() => onDrill('excluded')}
        />
      </div>
    </SectionCard>
  );
}

// =================== Applications ===================
function ApplicationsSection({ data, onDrill }) {
  const a = data.applications;
  const total = a.total || 1;
  const wApprov = (a.approved / total) * 100;
  const wPending = (a.pending / total) * 100;
  const wDenied = (a.denied / total) * 100;

  return (
    <SectionCard title="Applications" accent="#1fa0e5" onExpand={() => onDrill('applications')}>
      <div className="minigrid-3" style={{ marginBottom: 14 }}>
        <div className="minicard" onClick={() => onDrill('applications')}>
          <div className="lbl">Total Applications</div>
          <div className="v tabular">{fmt.num(a.total)}</div>
        </div>
        <div className="minicard">
          <div className="lbl" style={{ color: 'var(--good)' }}>Approved</div>
          <div className="v tabular" style={{ color: 'var(--good)' }}>{fmt.num(a.approved)}</div>
        </div>
        <div className="minicard">
          <div className="lbl" style={{ color: 'var(--bad)' }}>Denied</div>
          <div className="v tabular" style={{ color: 'var(--bad)' }}>{fmt.num(a.denied)}</div>
        </div>
      </div>

      <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6, fontWeight: 600 }}>Pipeline</div>
      <div style={{ display: 'flex', height: 10, borderRadius: 5, overflow: 'hidden', marginBottom: 8 }}>
        <div style={{ width: `${wApprov}%`, background: 'var(--good)' }}/>
        <div style={{ width: `${wPending}%`, background: '#c4cad1' }}/>
        <div style={{ width: `${wDenied}%`, background: 'var(--bad)' }}/>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-muted)' }}>
        <span><span style={{ color: 'var(--good)', fontWeight: 600 }}>● </span>{a.approved} approved</span>
        <span><span style={{ color: '#9aa3ad', fontWeight: 600 }}>● </span>{a.pending} in review</span>
        <span><span style={{ color: 'var(--bad)', fontWeight: 600 }}>● </span>{a.denied} denied</span>
      </div>
    </SectionCard>
  );
}

// =================== Renewals & Move-outs ===================
function RenewalsSection({ data, onDrill }) {
  const r = data.renewals;
  return (
    <SectionCard title="Renewals & Move-outs" accent="#d49a2a" onExpand={() => onDrill('renewals')}>
      <div className="minigrid-3">
        <div className="minicard">
          <div className="lbl">Expiring Leases</div>
          <div className="v tabular">{fmt.num(r.expiring)}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Next 60 days</div>
        </div>
        <div className="minicard">
          <div className="lbl">Notice Given</div>
          <div className="v tabular" style={{ color: 'var(--bad)' }}>{fmt.num(r.notice_given)}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Move-out scheduled</div>
        </div>
        <div className="minicard">
          <div className="lbl">Outstanding Renewals</div>
          <div className="v tabular" style={{ color: 'var(--warn)' }}>{fmt.num(r.outstanding)}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Awaiting response</div>
        </div>
      </div>
    </SectionCard>
  );
}

// =================== Properties ===================
function PropertiesSection({ data }) {
  const p = data.properties;
  const total = data.vacancy.total_units;
  return (
    <SectionCard title="Properties" accent="#6b7480">
      <div className="prop-row">
        <div className="info">
          <div className="icon-circle gain">{Icon.arrowUp()}</div>
          <div>
            <div className="lbl">Gained Properties</div>
            <div className="meta">New to portfolio in range</div>
          </div>
        </div>
        <div className="v" style={{ color: 'var(--good)' }}>+{p.gained}</div>
      </div>
      <div className="prop-row">
        <div className="info">
          <div className="icon-circle loss">{Icon.arrowDown()}</div>
          <div>
            <div className="lbl">Lost Properties</div>
            <div className="meta">Offboarded from portfolio</div>
          </div>
        </div>
        <div className="v" style={{ color: 'var(--bad)' }}>−{p.lost}</div>
      </div>
      <div className="prop-row">
        <div className="info">
          <div className="icon-circle" style={{ background: 'var(--rp-blue-soft)', color: 'var(--rp-blue-dark)' }}>{Icon.building()}</div>
          <div>
            <div className="lbl">Total Units Managed</div>
            <div className="meta">Across active portfolios</div>
          </div>
        </div>
        <div className="v">{fmt.num(total)}</div>
      </div>
    </SectionCard>
  );
}

Object.assign(window, {
  TopStrip, DelinquencySection, VacancySection,
  ApplicationsSection, RenewalsSection, PropertiesSection,
});
