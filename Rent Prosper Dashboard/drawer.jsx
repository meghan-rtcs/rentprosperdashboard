/* Drawer panel for drill-down details */

function Drawer({ open, kind, data, onClose }) {
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  let title = '', sub = '', body = null;

  if (kind === 'delinquency') {
    title = 'Delinquent Tenants';
    sub = `${data.delinquency.total_tenants} tenants · ${fmt.money(data.delinquency.total_amount, { cents: true })} outstanding`;
    body = (
      <table className="dt-table">
        <thead>
          <tr>
            <th>Tenant</th><th>Unit</th><th className="num">Balance</th><th className="num">Days</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {window.RP_DATA.DELINQUENT_TENANTS.map(t => (
            <tr key={t.id}>
              <td><strong>{t.name}</strong><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Last paid {t.last_paid}</div></td>
              <td>{t.unit}</td>
              <td className="num"><strong>{fmt.money(t.balance, { cents: true })}</strong></td>
              <td className="num">{t.days}</td>
              <td>
                <span className={`badge ${t.status === 'Eviction' ? 'eviction' : t.status === 'Notice' ? 'notice' : 'past'}`}>
                  {t.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  if (kind === 'vacancy') {
    title = 'Vacant Units';
    sub = `${data.vacancy.unrented} unrented · avg ${data.vacancy.avg_days_vacant_ready.toFixed(1)} days to fill`;
    body = (
      <table className="dt-table">
        <thead>
          <tr><th>Unit</th><th>Status</th><th className="num">Days Vacant</th><th className="num">Listed Rent</th><th>Posted</th></tr>
        </thead>
        <tbody>
          {window.RP_DATA.VACANT_UNITS.map(u => (
            <tr key={u.id}>
              <td><strong>{u.unit}</strong></td>
              <td><span className={`badge ${
                u.status === 'Ready' ? 'ready' :
                u.status === 'Ready 30+' ? 'r30' :
                u.status === 'Unrented 60+' ? 'u60' : 'turnover'
              }`}>{u.status}</span></td>
              <td className="num">{u.days}</td>
              <td className="num">{fmt.money(u.rent)}</td>
              <td>{u.posted ? <span style={{ color: 'var(--good)', display: 'inline-flex' }}>{Icon.check()}</span> : <span style={{ color: 'var(--text-faint)', fontSize: 12 }}>—</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  if (kind === 'applications') {
    title = 'Recent Applications';
    sub = `${data.applications.total} total · ${data.applications.approved} approved · ${data.applications.denied} denied`;
    body = (
      <table className="dt-table">
        <thead>
          <tr><th>Applicant</th><th>Unit</th><th>Status</th><th>Received</th><th>Score</th></tr>
        </thead>
        <tbody>
          {window.RP_DATA.APPLICATIONS_DETAIL.map(a => (
            <tr key={a.id}>
              <td><strong>{a.applicant}</strong></td>
              <td>{a.unit}</td>
              <td><span className={`badge ${a.status.toLowerCase()}`}>{a.status}</span></td>
              <td>{a.received}</td>
              <td>{a.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  if (kind === 'renewals') {
    title = 'Renewals & Move-outs';
    sub = `${data.renewals.expiring} expiring · ${data.renewals.outstanding} outstanding`;
    body = (
      <div style={{ padding: 24 }}>
        <div className="empty" style={{ padding: 0, textAlign: 'left' }}>
          <p style={{ color: 'var(--text)', marginTop: 0 }}>Detailed renewal pipeline would appear here, sourced from the AppFolio Renewals report endpoint.</p>
          <p>Connect via <code style={{ background: 'var(--surface-alt)', padding: '2px 6px', borderRadius: 3, fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>/api/v2/reports/lease_expirations.json</code> to populate this view.</p>
        </div>
      </div>
    );
  }

  if (kind === 'excluded') {
    const rows = window.RP_DATA.EXCLUDED_UNITS || [];
    title = 'Units Not Included in Metrics';
    sub = `${rows.length} units excluded · custom field “Include in Performance Metrics” = No`;
    body = (
      <React.Fragment>
        <div style={{ padding: '14px 24px 0', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.55 }}>
          These units are filtered out of occupancy and vacancy formulas. To change inclusion, edit the unit's
          <strong style={{ color: 'var(--text)' }}> Include in Performance Metrics </strong>
          custom field in AppFolio.
        </div>
        <table className="dt-table">
          <thead>
            <tr><th>Unit</th><th>Property</th><th>Reason</th><th style={{ textAlign: 'right' }}>Updated</th></tr>
          </thead>
          <tbody>
            {rows.map(u => (
              <tr key={u.id}>
                <td><strong>{u.unit}</strong></td>
                <td>{u.property}</td>
                <td><span className="pill warn">{u.reason}</span></td>
                <td style={{ textAlign: 'right', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>{u.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </React.Fragment>
    );
  }

  return (
    <React.Fragment>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={onClose}/>
      <div className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <div>
            <h2>{title}</h2>
            <div className="sub">{sub}</div>
          </div>
          <button className="close-btn" onClick={onClose}>{Icon.x()}</button>
        </div>
        <div className="drawer-body">{body}</div>
      </div>
    </React.Fragment>
  );
}

window.Drawer = Drawer;
