/* src/pages/Admin/AdminCategories.jsx */
import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../services/api';
import { ICON_MAP, ICON_OPTIONS } from '../../utils/dataStore';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

// ─── shared styles ────────────────────────────────────────────────────────────
const S = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
    backdropFilter: 'blur(4px)', zIndex: 2000,
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
  },
  modal: {
    background: '#161620', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '16px', padding: '2rem', width: '100%', maxWidth: '520px',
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
};

const emptyForm = { title: '', description: '', iconKey: 'FaStar' };

// ─── Icon Picker ──────────────────────────────────────────────────────────────
const IconPicker = ({ value, onChange }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.5rem' }}>
    {ICON_OPTIONS.map((key) => {
      const Icon = ICON_MAP[key];
      const selected = key === value;
      return (
        <button
          key={key}
          type="button"
          title={key}
          onClick={() => onChange(key)}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: '0.25rem', padding: '0.5rem',
            background: selected ? 'rgba(255,208,0,0.15)' : 'rgba(255,255,255,0.04)',
            border: selected ? '1.5px solid #FFD000' : '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px', cursor: 'pointer', color: selected ? '#FFD000' : 'rgba(255,255,255,0.5)',
            fontSize: '0.6rem', transition: 'all 0.15s',
          }}
        >
          <Icon size={18} />
          <span>{key.replace('Fa', '')}</span>
        </button>
      );
    })}
  </div>
);

// ─── Modal ───────────────────────────────────────────────────────────────────
const CategoryModal = ({ category, onSave, onClose }) => {
  const editing = !!category?.id;
  const [form, setForm] = useState(editing ? { ...category } : emptyForm);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setErr('Title is required.'); return; }
    setSaving(true);
    try {
      await onSave(form);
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
          <h3 style={{ fontFamily: 'Outfit', fontSize: '1.35rem', margin: 0 }}>{editing ? 'Edit Category' : 'Add New Category'}</h3>
          <button onClick={onClose} style={{ ...S.btnGhost, padding: '0.3rem 0.7rem' }}>✕</button>
        </div>

        {err && <div style={{ background: 'rgba(214,40,40,0.12)', border: '1px solid rgba(214,40,40,0.3)', color: '#ff6b6b', borderRadius: '8px', padding: '0.7rem 1rem', fontSize: '0.82rem', marginBottom: '1rem' }}>{err}</div>}

        <form onSubmit={handleSubmit}>
          <div style={S.field}>
            <label style={S.label}>Category Title *</label>
            <input style={S.input} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Government IDs & PAN" required />
          </div>

          <div style={S.field}>
            <label style={S.label}>Description</label>
            <textarea style={{ ...S.input, minHeight: '80px', resize: 'vertical' }} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Short description shown on the category card..." />
          </div>

          <div style={S.field}>
            <label style={S.label}>Icon</label>
            <IconPicker value={form.iconKey} onChange={(v) => set('iconKey', v)} />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} style={S.btnGhost}>Cancel</button>
            <button type="submit" style={S.btnPrimary} disabled={saving}>
              {saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Delete Confirm ───────────────────────────────────────────────────────────
const DeleteConfirm = ({ category, onConfirm, onClose }) => (
  <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div style={{ ...S.modal, maxWidth: '420px', textAlign: 'center' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⚠️</div>
      <h3 style={{ fontFamily: 'Outfit', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Delete Category?</h3>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
        "<strong style={{ color: '#fff' }}>{category.title}</strong>" will be permanently deleted.
      </p>
      {category.serviceCount > 0 && (
        <p style={{ color: '#ff6b6b', fontSize: '0.82rem', marginBottom: '1rem', background: 'rgba(214,40,40,0.1)', border: '1px solid rgba(214,40,40,0.2)', borderRadius: '8px', padding: '0.5rem 0.75rem' }}>
          ⚠️ This will also delete <strong>{category.serviceCount}</strong> linked service{category.serviceCount > 1 ? 's' : ''}!
        </p>
      )}
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1rem' }}>
        <button onClick={onClose} style={S.btnGhost}>Cancel</button>
        <button onClick={onConfirm} style={S.btnDanger}>Yes, Delete</button>
      </div>
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | category object
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const reload = useCallback(async () => {
    const data = await api.getCategories();
    setCategories(data);
  }, []);

  useEffect(() => {
    reload().finally(() => setLoading(false));
  }, [reload]);

  const handleSave = async (form) => {
    if (form.id) {
      await api.updateCategory(form.id, form);
      showToast('✅ Category updated!');
    } else {
      await api.addCategory({ ...form, id: form.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') });
      showToast('✅ Category added!');
    }
    await reload();
  };

  const handleDelete = async () => {
    await api.deleteCategory(deleteTarget.id);
    setDeleteTarget(null);
    showToast('🗑️ Category deleted.');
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
          <h2 style={{ fontFamily: 'Outfit', fontSize: 'clamp(1.35rem, 4vw, 1.75rem)', margin: 0 }}>Manage Categories</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>{categories.length} categor{categories.length !== 1 ? 'ies' : 'y'} total</p>
        </div>
        <button style={S.btnPrimary} onClick={() => setModal('add')}>+ Add Category</button>
      </div>

      {/* Grid of category cards */}
      {categories.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px' }}>
          No categories yet. Click <strong style={{ color: '#FFD000' }}>+ Add New Category</strong> to get started.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {categories.map((cat) => {
            const Icon = cat.icon || ICON_MAP['FaStar'];
            return (
              <div
                key={cat.id}
                style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(255,208,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFD000', flexShrink: 0 }}>
                    <Icon size={18} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cat.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,208,0,0.7)' }}>{cat.serviceCount || 0} service{cat.serviceCount !== 1 ? 's' : ''}</div>
                  </div>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', lineHeight: 1.5, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {cat.description || 'No description.'}
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <button style={{ ...S.actionBtn('#FFD000'), marginLeft: 0, flex: 1, textAlign: 'center' }} onClick={() => setModal(cat)}>✏️ Edit</button>
                  <button style={{ ...S.actionBtn('#ff6b6b'), marginLeft: 0, flex: 1, textAlign: 'center' }} onClick={() => setDeleteTarget(cat)}>🗑️ Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {modal && (
        <CategoryModal
          category={modal === 'add' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
      {deleteTarget && (
        <DeleteConfirm
          category={deleteTarget}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};

export default AdminCategories;
