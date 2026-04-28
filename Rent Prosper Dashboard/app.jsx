/* Main app */

const { useState: useStateA, useEffect: useEffectA } = React;

const TWEAKS_DEFAULTS = /*EDITMODE-BEGIN*/{
  "rangeKey": "last_15",
  "portfolio": "all",
  "showTrendlines": true,
  "compactDensity": false,
  "accentColor": "#1fa0e5"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAKS_DEFAULTS);
  const [drawer, setDrawer] = useStateA({ open: false, kind: null });

  const rangeKey = window.RP_DATA.RANGES[tweaks.rangeKey] ? tweaks.rangeKey : 'last_15';
  const range = window.RP_DATA.RANGES[rangeKey];
  const data = window.RP_DATA.DATA[rangeKey];

  // Apply accent color via CSS var
  useEffectA(() => {
    document.documentElement.style.setProperty('--rp-blue', tweaks.accentColor);
  }, [tweaks.accentColor]);

  // Apply density
  useEffectA(() => {
    document.body.style.fontSize = tweaks.compactDensity ? '13px' : '14px';
  }, [tweaks.compactDensity]);

  const drill = (kind) => setDrawer({ open: true, kind });
  const close = () => setDrawer({ open: false, kind: drawer.kind });

  return (
    <React.Fragment>
      {/* Header */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-logo">
            <span className="rent">RENT</span>
            <span className="prosper" style={{ color: tweaks.accentColor }}>PROSPER</span>
          </div>
          <div className="brand-divider"/>
          <div className="brand-tag">Operations Dashboard</div>
        </div>
        <div className="header-meta">
          <div className="header-status">
            <span className="status-dot"/>
            AppFolio sync · 2 min ago
          </div>
          <div className="range-pill">
            <span className="dot"/>
            {range.label} · {range.start} → {range.end}
          </div>
          <div className="user-chip">MR</div>
        </div>
      </header>

      <main className="main">
        <div className="page-title-row">
          <div>
            <h1 className="page-title">Today's Overview</h1>
            <p className="page-sub">Live operational KPIs across all portfolios — sourced from AppFolio Reports API</p>
          </div>
          <div className="toolbar">
            <button className="toolbar-btn">{Icon.filter()} Filters</button>
            <button className="toolbar-btn">{Icon.refresh()} Refresh</button>
            <button className="toolbar-btn primary">{Icon.download()} Export</button>
          </div>
        </div>

        <TopStrip data={data} onDrill={drill}/>

        <div className="grid">
          <DelinquencySection data={data} onDrill={drill}/>
          <VacancySection data={data} onDrill={drill}/>
          <ApplicationsSection data={data} onDrill={drill}/>
          <RenewalsSection data={data} onDrill={drill}/>
          <div className="span-2">
            <PropertiesSection data={data}/>
          </div>
        </div>

        <div className="note-strip">
          {Icon.doc()}
          <span>Data refreshes every 15 minutes. Endpoints used:</span>
          <span className="src">aged_receivable_detail</span>
          <span className="src">delinquency</span>
          <span className="src">rental_applications</span>
          <span className="src">unit_vacancy</span>
          <span className="src">lease_expirations</span>
        </div>
      </main>

      <Drawer open={drawer.open} kind={drawer.kind} data={data} onClose={close}/>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Date Range">
          <TweakSelect
            label="Range"
            value={tweaks.rangeKey}
            options={Object.entries(window.RP_DATA.RANGES).map(([k, r]) => ({ value: k, label: r.label }))}
            onChange={(v) => setTweak('rangeKey', v)}
          />
        </TweakSection>
        <TweakSection label="Portfolio">
          <TweakRadio
            label="Filter by"
            value={tweaks.portfolio}
            options={[
              { value: 'all', label: 'All' },
              { value: 'res', label: 'Residential' },
              { value: 'comm', label: 'Commercial' },
            ]}
            onChange={(v) => setTweak('portfolio', v)}
          />
        </TweakSection>
        <TweakSection label="Display">
          <TweakToggle label="Trendlines on KPI cards" value={tweaks.showTrendlines} onChange={(v) => setTweak('showTrendlines', v)}/>
          <TweakToggle label="Compact density" value={tweaks.compactDensity} onChange={(v) => setTweak('compactDensity', v)}/>
          <TweakColor label="Accent color" value={tweaks.accentColor} onChange={(v) => setTweak('accentColor', v)}/>
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
