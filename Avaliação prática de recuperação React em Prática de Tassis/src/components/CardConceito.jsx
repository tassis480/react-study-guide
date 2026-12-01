function CardConceito({ conteudo, revisado, onToggle }) {
  return (
    <article className={`concept-card ${revisado ? 'revisado' : ''}`}>
      <div className="card-number">{String(conteudo.id).padStart(2, '0')}</div>
      <h2>{conteudo.titulo}</h2>
      <p>{conteudo.explicacao}</p>
      <div className="example">
        <span>Exemplo prático</span>
        <code>{conteudo.exemplo}</code>
      </div>
      {conteudo.erro && (
        <div className="error-correction">
          <strong>Erro comum:</strong> {conteudo.erro}
        </div>
      )}
      <button
        type="button"
        className={revisado ? 'review-button reviewed' : 'review-button'}
        onClick={() => onToggle(conteudo.id)}
      >
        {revisado ? 'Revisado ✓' : 'Marcar como revisado'}
      </button>
    </article>
  )
}

export default CardConceito
