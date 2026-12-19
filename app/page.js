import { Suspense } from 'react'
import Confetes from './confetes'

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1',
      { cache: 'no-store', signal: AbortSignal.timeout(5000) },
    )
    const total = resposta.headers.get('x-pagination-total-rows')
    if (resposta.ok && total && /^\d+$/.test(total)) {
      return Number(total).toLocaleString('pt-BR')
    }
  } catch (erro) {
    console.error('Falha ao consultar o TabNews', erro)
  }
  return null
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos()

  if (!total) return 'Total de conteúdos temporariamente indisponível.'

  return (
    <>
      <strong>{total}</strong> conteúdos publicados no TabNews
    </>
  )
}

export default function Home() {
  return (
    <main>
      <Confetes />
      <h1>Em construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na internet
        para quem trabalha com tecnologia e precisa consumir conteúdos com valor
        concreto.
      </p>
      <p className="total">
        <Suspense fallback="Carregando total de conteúdos…">
          <TotalDeConteudos />
        </Suspense>
      </p>
      <a href="https://www.tabnews.com.br/">Visitar o TabNews oficial ↗</a>
    </main>
  )
}
