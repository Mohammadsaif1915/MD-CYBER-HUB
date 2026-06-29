/* src/pages/Admin/AdminServices.jsx */
import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../services/api';
import { ICON_OPTIONS } from '../../utils/dataStore';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

// ─── tiny inline styles ───────────────────────────────────────────────────────
const S = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
    backdropFilter: 'blur(4px)', zIndex: 2000,
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
  },
  modal: {
    background: '#161620', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '16px', padding: '2rem', width: '100%', maxWidth: '620px',
    maxHeight: '90vh', overflowY: 'auto',
  },
  input: {
    width: '100%', padding: '0.7rem 0.9rem',
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '8px', color: '#fff', fontSize: '0.9rem', fontFamily: 'inherit',
    outline: 'none', boxSizing: 'border-box',
  },
  label: { fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: '0.3rem', display: 'block' },
  field: { display: 'flex', flexDirection: 'column', marginBottom: '1rem' },
  btnPrimary: {
    padding: '0.65rem 1.4rem', background: 'linear-gradient(135deg,#FFD000,#FFA800)',
    color: '#0a0a0f', border: 'none', borderRadius: '8px', fontWeight: 700,
    cursor: 'pointer', fontSize: '0.88rem', fontFamily: 'inherit',
  },
  btnDanger: {
    padding: '0.65rem 1.4rem', background: 'rgba(214,40,40,0.15)',
    color: '#ff6b6b', border: '1px solid rgba(214,40,40,0.3)', borderRadius: '8px',
    fontWeight: 600, cursor: 'pointer', fontSize: '0.88rem', fontFamily: 'inherit',
  },
  btnGhost: {
    padding: '0.65rem 1.4rem', background: 'transparent',
    color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '8px', fontWeight: 600, cursor: 'pointer', fontSize: '0.88rem', fontFamily: 'inherit',
  },
  actionBtn: (color) => ({
    padding: '0.3rem 0.7rem', background: 'transparent',
    border: `1px solid ${color}`, color, borderRadius: '4px',
    cursor: 'pointer', fontSize: '0.78rem', fontFamily: 'inherit',
    marginLeft: '0.4rem', whiteSpace: 'nowrap',
  }),
  badge: (bg, color) => ({
    display: 'inline-block', padding: '0.2rem 0.55rem',
    borderRadius: '4px', fontSize: '0.72rem', fontWeight: 700,
    background: bg, color, letterSpacing: '0.3px',
  }),
};

const emptyForm = {
  title: '', categoryId: '', categoryName: '',
  shortDesc: '', longDesc: '',
  price: '', processingTime: '', fee: '', eligibility: '',
  documentsRequired: '', steps: '',
};

// ─── Modal ───────────────────────────────────────────────────────────────────
const ServiceModal = ({ service, categories, onSave, onClose }) => {
  const editing = !!service?.id;
  const [form, setForm] = useState(() =>
    editing
      ? {
          ...service,
          documentsRequired: (service.documentsRequired || []).join('\n'),
          steps: (service.steps || []).join('\n'),
        }
      : emptyForm
  );
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleCat = (e) => {
    const cat = categories.find((c) => c.id === e.target.value);
    if (cat) set('categoryId', cat.id) || set('categoryName', cat.title);
    setForm((f) => ({ ...f, categoryId: cat?.id || '', categoryName: cat?.title || '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.categoryId) { setErr('Title and Category are required.'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        documentsRequired: form.documentsRequired.split('\n').map((s) => s.trim()).filter(Boolean),
        steps: form.steps.split('\n').map((s) => s.trim()).filter(Boolean),
      };
      await onSave(payload);
      onClose();
    } catch (e) {
      setErr(e.message);
      setSaving(false);
    }
  };

  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Outfit', fontSize: '1.35rem', margin: 0 }}>{editing ? 'Edit Service' : 'Add New Service'}</h3>
          <button onClick={onClose} style={{ ...S.btnGhost, padding: '0.3rem 0.7rem' }}>✕</button>
        </div>

        {err && <div style={{ background: 'rgba(214,40,40,0.12)', border: '1px solid rgba(214,40,40,0.3)', color: '#ff6b6b', borderRadius: '8px', padding: '0.7rem 1rem', fontSize: '0.82rem', marginBottom: '1rem' }}>{err}</div>}

        <form onSubmit={handleSubmit}>
          <div style={S.field}>
            <label style={S.label}>Service Title *</label>
            <input style={S.input} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. New PAN Card Application" required />
          </div>

          <div style={S.field}>
            <label style={S.label}>Category *</label>
            <select style={S.input} value={form.categoryId} onChange={handleCat} required>
              <option value="">— Select Category —</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div style={S.field}>
              <label style={S.label}>Price / Tag</label>
              <input style={S.input} value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="e.g. Fast 3-Day e-PAN" />
            </div>
            <div style={S.field}>
              <label style={S.label}>Processing Time</label>
              <input style={S.input} value={form.processingTime} onChange={(e) => set('processingTime', e.target.value)} placeholder="e.g. 3 working days" />
            </div>
          </div>

          <div style={S.field}>
            <label style={S.label}>Short Description</label>
            <input style={S.input} value={form.shortDesc} onChange={(e) => set('shortDesc', e.target.value)} placeholder="One-line description shown on cards" />
          </div>

          <div style={S.field}>
            <label style={S.label}>Full Description</label>
            <textarea style={{ ...S.input, minHeight: '80px', resize: 'vertical' }} value={form.longDesc} onChange={(e) => set('longDesc', e.target.value)} placeholder="Detailed service description..." />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div style={S.field}>
              <label style={S.label}>Fee Details</label>
              <input style={S.input} value={form.fee} onChange={(e) => set('fee', e.target.value)} placeholder="e.g. ₹150 Gov. Fees + Charges" />
            </div>
            <div style={S.field}>
              <label style={S.label}>Eligibility</label>
              <input style={S.input} value={form.eligibility} onChange={(e) => set('eligibility', e.target.value)} placeholder="e.g. All Indian citizens" />
            </div>
          </div>

          <div style={S.field}>
            <label style={S.label}>Documents Required (one per line)</label>
            <textarea style={{ ...S.input, minHeight: '90px', resize: 'vertical' }} value={form.documentsRequired} onChange={(e) => set('documentsRequired', e.target.value)} placeholder={"Aadhaar Card\nPAN Card\nPassport Photo"} />
          </div>

          <div style={S.field}>
            <label style={S.label}>Steps / Process (one per line)</label>
            <textarea style={{ ...S.input, minHeight: '90px', resize: 'vertical' }} value={form.steps} onChange={(e) => set('steps', e.target.value)} placeholder={"Submit documents\nWe file the application\nGet updates"} />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button type="button" onClick={onClose} style={S.btnGhost}>Cancel</button>
            <button type="submit" style={S.btnPrimary} disabled={saving}>
              {saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Service'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Delete Confirm ───────────────────────────────────────────────────────────
const DeleteConfirm = ({ name, onConfirm, onClose }) => (
  <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div style={{ ...S.modal, maxWidth: '400px', textAlign: 'center' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🗑️</div>
      <h3 style={{ fontFamily: 'Outfit', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Delete Service?</h3>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
        "<strong style={{ color: '#fff' }}>{name}</strong>" will be permanently removed from the public website.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
        <button onClick={onClose} style={S.btnGhost}>Cancel</button>
        <button onClick={onConfirm} style={S.btnDanger}>Yes, Delete</button>
      </div>
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | service object
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const reload = useCallback(async () => {
    const [s, c] = await Promise.all([api.getServices(), api.getCategories()]);
    setServices(s);
    setCategories(c);
  }, []);

  useEffect(() => {
    reload().finally(() => setLoading(false));
  }, [reload]);

  const handleSave = async (payload) => {
    if (payload.id) {
      await api.updateService(payload.id, payload);
      showToast('✅ Service updated successfully!');
    } else {
      await api.addService(payload);
      showToast('✅ New service added!');
    }
    await reload();
  };

  const handleDelete = async () => {
    await api.deleteService(deleteTarget.id);
    setDeleteTarget(null);
    showToast('🗑️ Service deleted.');
    await reload();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', top: '1.5rem', right: '1rem', zIndex: 3000, background: '#161620', border: '1px solid rgba(255,208,0,0.3)', color: '#fff', borderRadius: '10px', padding: '0.85rem 1.25rem', fontSize: '0.88rem', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', fontFamily: 'inherit', maxWidth: 'calc(100vw - 2rem)' }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ fontFamily: 'Outfit', fontSize: 'clamp(1.35rem, 4vw, 1.75rem)', margin: 0 }}>Manage Services</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>{services.length} service{services.length !== 1 ? 's' : ''} total</p>
        </div>
        <button style={S.btnPrimary} onClick={() => setModal('add')}>+ Add Service</button>
      </div>

      {/* Table + Card List */}
      {services.length === 0 ? (
        <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '3rem', textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem' }}>
          No services yet. Click <strong style={{ color: '#FFD000' }}>+ Add New Service</strong> to get started.
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="svc-table-wrap" style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.5rem', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '680px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                  <th style={{ padding: '0.65rem 0.5rem' }}>#</th>
                  <th style={{ padding: '0.65rem 0.5rem' }}>Service Title</th>
                  <th style={{ padding: '0.65rem 0.5rem' }}>Category</th>
                  <th style={{ padding: '0.65rem 0.5rem' }}>Price</th>
                  <th style={{ padding: '0.65rem 0.5rem' }}>Processing</th>
                  <th style={{ padding: '0.65rem 0.5rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((item, i) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.86rem', transition: 'background 0.15s' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '0.85rem 0.5rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.76rem' }}>{i + 1}</td>
                    <td style={{ padding: '0.85rem 0.5rem', fontWeight: 600, maxWidth: '200px' }}>
                      <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</div>
                      {item.shortDesc && <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.73rem', marginTop: '0.2rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.shortDesc}</div>}
                    </td>
                    <td style={{ padding: '0.85rem 0.5rem' }}>
                      <span style={S.badge('rgba(255,208,0,0.1)', '#FFD000')}>{item.categoryName || '—'}</span>
                    </td>
                    <td style={{ padding: '0.85rem 0.5rem', color: '#FFD000', fontSize: '0.8rem' }}>{item.price || '—'}</td>
                    <td style={{ padding: '0.85rem 0.5rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>{item.processingTime || '—'}</td>
                    <td style={{ padding: '0.85rem 0.5rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button style={S.actionBtn('#FFD000')} onClick={() => setModal(item)}>✏️ Edit</button>
                      <button style={S.actionBtn('#ff6b6b')} onClick={() => setDeleteTarget(item)}>🗑️ Del</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <div className="svc-card-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {services.map((item) => (
              <div key={`mob-${item.id}`} style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.93rem', flex: 1 }}>{item.title}</div>
                  <span style={S.badge('rgba(255,208,0,0.1)', '#FFD000')}>{item.categoryName || '—'}</span>
                </div>
                {item.shortDesc && <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>{item.shortDesc}</div>}
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.75rem' }}>
                  {item.price && <span>💰 {item.price}</span>}
                  {item.processingTime && <span>⏱ {item.processingTime}</span>}
                </div>
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <button style={{ ...S.actionBtn('#FFD000'), marginLeft: 0, flex: 1, textAlign: 'center' }} onClick={() => setModal(item)}>✏️ Edit</button>
                  <button style={{ ...S.actionBtn('#ff6b6b'), marginLeft: 0, flex: 1, textAlign: 'center' }} onClick={() => setDeleteTarget(item)}>🗑️ Delete</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      <style>{`
        @media (min-width: 641px) { .svc-card-list { display: none !important; } }
        @media (max-width: 640px) { .svc-table-wrap { display: none !important; } .svc-card-list { display: flex !important; } }
      `}</style>

      {/* Modals */}
      {modal && (
        <ServiceModal
          service={modal === 'add' ? null : modal}
          categories={categories}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
      {deleteTarget && (
        <DeleteConfirm
          name={deleteTarget.title}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};

export default AdminServices;
