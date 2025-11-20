import React from 'react';
import './Menu.css';

function Menu({ onNavigate }) {
  return (
    <nav className="menu">
      <button onClick={() => onNavigate('doces')}>Doces</button>
      <button onClick={() => onNavigate('vitrine')}>Vitrine</button>
      <button onClick={() => onNavigate('movimentacoes')}>Movimentações</button>
      <button onClick={() => onNavigate('historico')}>Histórico</button>
      <button onClick={() => onNavigate('relatorios')}>Relatórios</button>
    </nav>
  );
}

export default Menu;
