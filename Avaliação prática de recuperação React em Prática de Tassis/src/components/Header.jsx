function Header({ revisados, total }) {
  return (
    <header className="header">
      <div>
        <p className="eyebrow">Guia interativo</p>
        <h1>React em Prática</h1>
        <p>Revise conceitos essenciais e registre suas dúvidas.</p>
      </div>
      <div className="progress" aria-live="polite">
        <strong>{revisados}/{total}</strong>
        <span>conteúdos revisados</span>
      </div>
    </header>
  )
}

export default Header
