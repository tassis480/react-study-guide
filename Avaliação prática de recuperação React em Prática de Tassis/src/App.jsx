import { useState } from 'react'
import Header from './components/Header'
import CardConceito from './components/CardConceito'
import ListaDuvidas from './components/ListaDuvidas'
import './App.css'

const conteudos = [
  {
    id: 1,
    titulo: 'Git e GitHub',
    explicacao: 'Git controla versões no computador; GitHub guarda o repositório remoto. Commit registra alterações locais, push envia commits e branch cria uma linha de desenvolvimento separada.',
    exemplo: 'git switch -c desenvolvimento',
    erro: 'Usar git add sem indicar arquivos não escolhe automaticamente tudo em alguns contextos. Use git add . para preparar as mudanças desta pasta.',
  },
  {
    id: 2,
    titulo: 'Node.js e npm',
    explicacao: 'Node.js executa JavaScript fora do navegador. O npm gerencia pacotes, scripts e dependências registradas no package.json.',
    exemplo: 'npm install react',
  },
  {
    id: 3,
    titulo: 'React e JSX',
    explicacao: 'React é uma biblioteca para construir interfaces por componentes. JSX permite escrever uma sintaxe parecida com HTML dentro do JavaScript.',
    exemplo: 'const saudacao = <h1>Olá, React!</h1>',
  },
  {
    id: 4,
    titulo: 'Componentes e props',
    explicacao: 'Um componente funcional é uma função que retorna JSX e deve começar com letra maiúscula. Props são dados recebidos de um componente pai.',
    exemplo: '<CardConceito titulo="React" />',
    erro: 'Escrever <cardconceito /> trata o nome como elemento HTML. Use <CardConceito /> com inicial maiúscula.',
  },
  {
    id: 5,
    titulo: 'Estado e Hooks',
    explicacao: 'useState guarda dados que mudam e provoca nova renderização. Hooks são chamados no topo do componente, sempre na mesma ordem.',
    exemplo: 'const [contador, setContador] = useState(0)',
    erro: 'Alterar a variável diretamente não atualiza a tela. Use o setter e, quando depender do valor anterior, use setContador(valor => valor + 1).',
  },
  {
    id: 6,
    titulo: 'Eventos e validação',
    explicacao: 'No React, eventos são conectados a funções por props como onClick. Antes de cadastrar texto, trim() remove espaços das extremidades e valida se sobra conteúdo.',
    exemplo: 'onClick={() => marcar(id)}',
    erro: 'Escrever onClick={marcar()} executa a função durante a renderização. Passe onClick={marcar} ou onClick={() => marcar(id)}.',
  },
  {
    id: 7,
    titulo: 'Listas e imutabilidade',
    explicacao: 'map() transforma um array em elementos JSX e key identifica cada item de forma estável. Novos estados devem ser criados sem alterar o array anterior.',
    exemplo: 'duvidas.map(duvida => <li key={duvida.id}>{duvida.texto}</li>)',
    erro: 'Não use o índice apenas como key quando a lista pode mudar nem use push() no estado; crie um novo array com [...duvidas, novaDuvida].',
  },
  {
    id: 8,
    titulo: 'Arquitetura web',
    explicacao: 'Frontend é a interface, backend processa regras e dados, API permite comunicação entre eles e localStorage salva dados no navegador. SPA navega sem recarregar a página; PWA adiciona recursos como instalação e funcionamento offline.',
    exemplo: 'localStorage.setItem("tema", "claro")',
  },
]

function App() {
  const [revisados, setRevisados] = useState([])

  function alternarRevisado(id) {
    setRevisados((atuais) =>
      atuais.includes(id)
        ? atuais.filter((itemId) => itemId !== id)
        : [...atuais, id],
    )
  }

  return (
    <main className="app">
      <Header revisados={revisados.length} total={conteudos.length} />
      <section className="cards-grid" aria-label="Conteúdos do guia">
        {conteudos.map((conteudo) => (
          <CardConceito
            key={conteudo.id}
            conteudo={conteudo}
            revisado={revisados.includes(conteudo.id)}
            onToggle={alternarRevisado}
          />
        ))}
      </section>
      <ListaDuvidas />
    </main>
  )
}

export default App
