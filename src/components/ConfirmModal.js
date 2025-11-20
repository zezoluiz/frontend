import React from 'react';

export default function ConfirmModal({ open, title = 'Confirmação', message, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', padding: 20, borderRadius: 8, width: 360, boxShadow: '0 6px 18px rgba(0,0,0,0.2)' }}>
        <h3 style={{ marginTop: 0 }}>{title}</h3>
        <p>{message}</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
          <button onClick={onCancel}>Cancelar</button>
          <button onClick={onConfirm} style={{ background: '#e91e63', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: 4 }}>Confirmar</button>
        </div>
      </div>
    </div>
  );
}
