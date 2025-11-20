import React, { useState, useEffect } from 'react';
// Temporarily avoid external UI imports that may be undefined in the running bundle
// (react-toastify and ConfirmModal). Fall back to native alert/confirm until we
// reintroduce them safely.

const API_URL = 'http://localhost:3001/api/doces';

export default function Doces() {
  const [doces, setDoces] = useState([]);
  const [form, setForm] = useState({ id: null, nome: '', preco: '', quantidade: '', foto: '' });
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toDeleteId, setToDeleteId] = useState(null);

  useEffect(() => { fetchDoces(); }, []);

  useEffect(() => {
    // debug: log imported components so we can see if any is undefined at runtime
    try {
      // eslint-disable-next-line no-console
      console.log('Debug imports:', { ConfirmModal, ToastContainer });
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Debug log failed', e);
    }
  }, []);

  async function fetchDoces() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setDoces(data);
    } catch (err) { console.error(err); toast.error('Erro ao buscar doces'); } finally { setLoading(false); }
  }

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function cadastrarDoce(e) {
    e.preventDefault();
    if (!form.nome) return alert('Nome obrigatório');
    setLoading(true);
    try {
      const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: form.nome, preco: Number(form.preco||0), quantidade: Number(form.quantidade||0), foto: form.foto||'', descricao: '', categoria: null }) });
      if (!res.ok) throw new Error('Falha ao criar');
      alert('Doce cadastrado');
      setForm({ id: null, nome: '', preco: '', quantidade: '', foto: '' });
      fetchDoces();
    } catch (err) { console.error(err); toast.error('Erro ao cadastrar'); } finally { setLoading(false); }
  }

  async function salvarEdicao(e) {
    e.preventDefault();
    if (!form.id) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/${form.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: form.nome, preco: Number(form.preco||0), quantidade: Number(form.quantidade||0), foto: form.foto||'', descricao: '', categoria: null }) });
      if (!res.ok) throw new Error('Falha ao salvar');
      alert('Doce atualizado');
      setForm({ id: null, nome: '', preco: '', quantidade: '', foto: '' });
      fetchDoces();
    } catch (err) { console.error(err); toast.error('Erro ao salvar'); } finally { setLoading(false); }
  }

  function confirmDelete(id) {
    if (!window.confirm('Confirma exclusão deste doce?')) return;
    excluirDoceConfirmed(id);
  }

  async function excluirDoceConfirmed(id) {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('falha');
      alert('Doce excluído');
      fetchDoces();
    } catch (err) { console.error(err); alert('Erro ao excluir'); } finally { setLoading(false); }
  }

  function iniciarEdicao(doce) { setForm({ id: doce.id, nome: doce.nome, preco: doce.preco, quantidade: doce.quantidade, foto: doce.foto || '' }); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  return (
    <div className="doces-container">
      {/* {ToastContainer ? <ToastContainer position="top-right" autoClose={2500} /> : null} */}
      {/* {ConfirmModal ? <ConfirmModal open={confirmOpen} title="Confirmar exclusão" message="Deseja excluir este doce?" onCancel={() => setConfirmOpen(false)} onConfirm={excluirDoceConfirmed} /> : null} */}

      <form className="doces-form-card" onSubmit={form.id ? salvarEdicao : cadastrarDoce}>
        <h2>{form.id ? 'Editar doce' : 'Cadastrar doce'}</h2>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} />
        <input name="preco" placeholder="Preço" type="number" value={form.preco} onChange={handleChange} />
        <input name="quantidade" placeholder="Quantidade" type="number" value={form.quantidade} onChange={handleChange} />
        <input name="foto" placeholder="URL foto" value={form.foto} onChange={handleChange} />
        <div style={{ marginTop: 8 }}>
          <button type="submit" disabled={loading}>{form.id ? (loading ? 'Salvando...' : 'Salvar') : (loading ? 'Cadastrando...' : 'Cadastrar')}</button>
          {form.id && <button type="button" onClick={() => setForm({ id: null, nome: '', preco: '', quantidade: '', foto: '' })}>Cancelar</button>}
        </div>
      </form>

      <div className="doces-list" style={{ marginTop: 20 }}>
        <h2>Doces</h2>
        {loading ? <p>Carregando...</p> : (
          <table>
            <thead>
              <tr><th>Nome</th><th>Preço</th><th>Qtd</th><th>Foto</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {doces.length === 0 ? <tr><td colSpan={5}>Nenhum doce</td></tr> : doces.map(d => (
                <tr key={d.id}>
                  <td>{d.nome}</td>
                  <td>R$ {Number(d.preco).toFixed(2)}</td>
                  <td>{d.quantidade}</td>
                  <td>{d.foto ? <img src={d.foto} alt={d.nome} style={{ width: 48, height: 48, objectFit: 'cover' }} /> : '-'}</td>
                  <td>
                    <button onClick={() => iniciarEdicao(d)} disabled={loading}>Editar</button>
                    <button onClick={() => confirmDelete(d.id)} disabled={loading}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
