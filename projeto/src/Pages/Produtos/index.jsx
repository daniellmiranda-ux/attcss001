import './style.css'

export default function Produtos() {
    return (
        <div className='page-produtos'>
            <h1>Nossos Produtos</h1>

            <p>
                Conheça nossas plataformas e pacotes de soluções integradas, desenhados para trazer automação, controle em tempo real e eficiência para o dia a dia da sua gestão.
            </p>

            <div className='produtos-grid'>
                <div className='produto-card'>
                    <h2>Plataforma ERP Contábil</h2>
                    <p>Um sistema de gestão integrado para você emitir notas fiscais, controlar o fluxo de caixa e enviar documentos para a nossa equipe em um clique.</p>
                </div>

                <div className='produto-card'>
                    <h2>Pacote Empreendedor Digital</h2>
                    <p>A solução ideal para MEIs e microempresas que precisam de suporte contábil essencial aliado a uma plataforma simplificada de controle financeiro.</p>
                </div>

                <div className='produto-card'>
                    <h2>Painel de BI (Business Intelligence)</h2>
                    <p>Relatórios dinâmicos e gráficos interativos atualizados em tempo real para você acompanhar a evolução dos lucros e despesas da sua empresa.</p>
                </div>
            </div>
        </div>
    )
}