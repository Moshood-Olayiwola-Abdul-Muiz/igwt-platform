import React from 'react';

const AdminDashboard = () => (
  <section className="section">
    <div className="container" style={{ display: 'grid', gap: '2rem' }}>
      <div className="card">
        <h2>Admin Command Center</h2>
        <p style={{ color: 'var(--muted)' }}>Monitor users, projects, and recurring subscriptions.</p>
      </div>

      <div className="grid grid-3">
        {[
          { label: 'Total Users', value: '4,218' },
          { label: 'Active Projects', value: '1,089' },
          { label: 'Monthly Recurring Revenue', value: '$12.6k' }
        ].map((item) => (
          <div key={item.label} className="card">
            <h3>{item.value}</h3>
            <p style={{ color: 'var(--muted)' }}>{item.label}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ display: 'grid', gap: '1rem' }}>
        <h3>Recent Payments</h3>
        <div style={{ display: 'grid', gap: '0.8rem' }}>
          {[
            { user: 'Chinedu', amount: '$3', status: 'Trial → Pro' },
            { user: 'Amina', amount: '$3', status: 'Paid' },
            { user: 'Sophie', amount: '$3', status: 'Paid' }
          ].map((payment) => (
            <div key={payment.user} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.6rem' }}>
              <span>{payment.user}</span>
              <span style={{ color: 'var(--muted)' }}>{payment.status}</span>
              <strong>{payment.amount}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ display: 'grid', gap: '1rem' }}>
        <h3>Active Projects</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--muted)' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', paddingBottom: '0.6rem' }}>Project</th>
              <th style={{ textAlign: 'left', paddingBottom: '0.6rem' }}>Client</th>
              <th style={{ textAlign: 'left', paddingBottom: '0.6rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              { project: 'Brand Partnerships', client: 'GlowLabs', status: 'In Review' },
              { project: 'Affiliate Launch', client: 'EcoSip', status: 'Active' },
              { project: 'CRM Cleanup', client: 'MarketHub', status: 'Completed' }
            ].map((row) => (
              <tr key={row.project}>
                <td style={{ padding: '0.4rem 0' }}>{row.project}</td>
                <td style={{ padding: '0.4rem 0' }}>{row.client}</td>
                <td style={{ padding: '0.4rem 0' }}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

export default AdminDashboard;
