import React from 'react';


import './App.css';
import Menu from './components/Menu';
import { useState } from 'react';
import Doces from './components/Doces';



function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="App">
      <header className="App-header">
        <div className="doceria-header-row">
          <div className="doceria-logo-placeholder">Logo</div>
          <h1 className="doceria-title">Amorah Doceria</h1>
        </div>
        <p className="doceria-slogan">Controle de Estoque e Vitrine</p>
        <Menu onNavigate={setPage} />
        {page === 'home' && (
          <div className="doceria-welcome">
            Bem-vinda ao sistema de controle da sua doceria!
          </div>
        )}
  {page === 'doces' && <Doces />}
        {page === 'vitrine' && (
          <div className="doceria-welcome">Gestão da vitrine (em breve)</div>
        )}
        {page === 'movimentacoes' && (
          <div className="doceria-welcome">Movimentações de estoque (em breve)</div>
        )}
        {page === 'historico' && (
          <div className="doceria-welcome">Histórico de movimentações (em breve)</div>
        )}
        {page === 'relatorios' && (
          <div className="doceria-welcome">Relatórios e gráficos (em breve)</div>
        )}
      </header>
    </div>
  );
}

export default App;
