/* src/pages/Admin/AdminSettings.jsx */
import React, { useState } from 'react';
import Button from '../../components/Button/Button';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    businessPhone: '+919307290119',
    businessEmail: 'info.mdcyberhub@gmail.com',
    maintenanceMode: false,
  });

  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    setTimeout(() => {
      setSaving(false);
      setSaveSuccess(true);
    }, 600);
  };

  return (
    <div style={{ maxWidth: '600px', width: '100%' }}>
      <h2 style={{ fontFamily: 'Outfit', fontSize: 'clamp(1.35rem, 4vw, 1.75rem)', marginBottom: '1.5rem' }}>Portal Settings</h2>

      <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '2rem' }}>
        {saveSuccess && (
          <div style={{ background: 'rgba(46, 196, 182, 0.1)', border: '1px solid var(--color-success)', color: 'var(--color-success)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.85rem', marginBottom: '1.25rem', textAlign: 'center' }}>
            Settings updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Public Business Phone</label>
            <input
              type="text"
              value={settings.businessPhone}
              onChange={(e) => setSettings({ ...settings, businessPhone: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Public Contact Email</label>
            <input
              type="email"
              value={settings.businessEmail}
              onChange={(e) => setSettings({ ...settings, businessEmail: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0.5rem 0' }}>
            <input
              type="checkbox"
              id="maintenanceMode"
              checked={settings.maintenanceMode}
              onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <label htmlFor="maintenanceMode" style={{ fontSize: '0.9rem', cursor: 'pointer' }}>
              Enable Maintenance Mode (Show maintenance warning on site)
            </label>
          </div>

          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AdminSettings;
