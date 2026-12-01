import { useState } from 'react'

function ListaDuvidas() {
  const [novaDuvida, setNovaDuvida] = useState('')
  const [duvidas, setDuvidas] = useState([])
  const [erro, setErro] = useState('')

  function adicionarDuvida(evento) {
    evento.preventDefault()

    const texto = novaDuvida.trim()
    if (!texto) {
      setErro('Digite uma dúvida antes de adicionar.')
      return
    }

    setDuvidas((duvidasAtuais) => [
      ...duvidasAtuais,
      { id: crypto.randomUUID(), texto },
    ])
    setNovaDuvida('')
    setErro('')
  }

  return (
    <section className="questions" aria-labelledby="duvidas-titulo">
      <div>
        <p className="eyebrow">Anotações</p>
        <h2 id="duvidas-titulo">Minhas dúvidas</h2>
      </div>

      <form onSubmit={adicionarDuvida} className="question-form">
        <label htmlFor="duvida">Escreva sua dúvida</label>
        <div className="input-row">
          <input
            id="duvida"
            type="text"
            value={novaDuvida}
            onChange={(event) => setNovaDuvida(event.target.value)}
            placeholder="Ex.: Como funcionam props?"
          />
          <button type="submit">Adicionar</button>
        </div>
        {erro && <p className="form-error" role="alert">{erro}</p>}
      </form>

      {duvidas.length === 0 ? (
        <p className="empty-state">Nenhuma dúvida registrada ainda.</p>
      ) : (
        <ul className="questions-list">
          {duvidas.map((duvida) => (
            <li key={duvida.id}>{duvida.texto}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ListaDuvidas
