import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Evolucao.css'

const evolucoesExemplo = [
    {
        id: 1,
        nome: 'Ana Oliveira',
        data: '10/10/2026',
        registro: 'Participou das atividades propostas.',
    },
    {
        id: 2,
        nome: 'Carlos Santos',
        data: '08/10/2026',
        registro: 'Demonstrou participação nas atividades em grupo.',
    },
    {
        id: 3,
        nome: 'Maria Souza',
        data: '06/10/2026',
        registro: 'Apresentou boa interação durante as atividades.',
    },
]

function Evolucao() {
    const navigate = useNavigate()

    const [busca, setBusca] = useState('')
    const [ordem, setOrdem] = useState('az')

    const evolucoesFiltradas = evolucoesExemplo
        .filter((evolucao) =>
            evolucao.nome.toLowerCase().includes(busca.toLowerCase())
        )
        .sort((a, b) => {
            const comparacao = a.nome.localeCompare(b.nome, 'pt-BR')

            return ordem === 'az' ? comparacao : -comparacao
        })

    return (
        <section className="evolucao-page">
            <header className="evolucao-heading">
                <h1>Evolução</h1>
                <p>
                    Consulte os registros de acompanhamento das
                    crianças e dos adolescentes.
                </p>
            </header>

            <div className="evolucao-filtros">
                <div className="evolucao-campo">
                    <label htmlFor="busca-evolucao">
                        Buscar participante pelo nome
                    </label>

                    <input
                        id="busca-evolucao"
                        type="text"
                        placeholder="Digite o nome do participante..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />
                </div>

                <div className="evolucao-campo">
                    <label htmlFor="ordem-evolucao">Ordem</label>

                    <select
                        id="ordem-evolucao"
                        value={ordem}
                        onChange={(e) => setOrdem(e.target.value)}
                    >
                        <option value="az">Nome (A a Z)</option>
                        <option value="za">Nome (Z a A)</option>
                    </select>
                </div>
            </div>

            <div className="evolucao-lista">
                <h2>Registros de evolução</h2>

                {evolucoesFiltradas.length === 0 ? (
                    <p className="evolucao-vazio">
                        Nenhum participante encontrado.
                    </p>
                ) : (
                    <div className="evolucao-tabela-container">
                        <table className="evolucao-tabela">
                            <thead>
                                <tr>
                                    <th>Participante</th>
                                    <th>Data</th>
                                    <th>Registro</th>
                                </tr>
                            </thead>

                            <tbody>
                                {evolucoesFiltradas.map((evolucao) => (
                                    <tr key={evolucao.id}>
                                        <td>{evolucao.nome}</td>
                                        <td>{evolucao.data}</td>
                                        <td>{evolucao.registro}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="evolucao-acoes">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="evolucao-botao"
                >
                    Voltar
                </button>
            </div>
        </section>
    )
}

export default Evolucao