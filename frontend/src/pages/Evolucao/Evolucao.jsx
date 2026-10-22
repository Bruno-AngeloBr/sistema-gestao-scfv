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

const participantesExemplo = ['Ana Oliveira', 'Carlos Santos', 'Maria Souza']

function Evolucao() {
    const navigate = useNavigate()

    const [evolucoes, setEvolucoes] = useState(evolucoesExemplo)
    const [busca, setBusca] = useState('')
    const [ordem, setOrdem] = useState('az')
    const [participante, setParticipante] = useState('')
    const [data, setData] = useState('')
    const [registro, setRegistro] = useState('')
    const [mensagem, setMensagem] = useState('')

    const evolucoesFiltradas = evolucoes
        .filter((evolucao) =>
            evolucao.nome.toLowerCase().includes(busca.toLowerCase())
        )
        .sort((a, b) => {
            const comparacao = a.nome.localeCompare(b.nome, 'pt-BR')

            return ordem === 'az' ? comparacao : -comparacao
        })

    function registrarEvolucao(event) {
        event.preventDefault()

        setEvolucoes((anteriores) => [
            {
                id: Date.now(),
                nome: participante,
                data: data.split('-').reverse().join('/'),
                registro: registro.trim(),
            },
            ...anteriores,
        ])
        setBusca('')
        setParticipante('')
        setData('')
        setRegistro('')
        setMensagem('Registro incluído nesta demonstração. O salvamento será integrado posteriormente.')
    }

    return (
        <section className="evolucao-page">
            <header className="evolucao-heading">
                <h1>Evolução</h1>
                <p>
                    Consulte os registros de acompanhamento das
                    crianças e dos adolescentes.
                </p>
            </header>

            <form className="evolucao-formulario" onSubmit={registrarEvolucao}>
                <h2>Registrar evolução</h2>
                <div className="evolucao-form-grid">
                    <label className="evolucao-campo">
                        Participante
                        <select
                            value={participante}
                            onChange={(event) => setParticipante(event.target.value)}
                            required
                        >
                            <option value="">Selecione</option>
                            {participantesExemplo.map((nome) => (
                                <option key={nome} value={nome}>{nome}</option>
                            ))}
                        </select>
                    </label>

                    <label className="evolucao-campo">
                        Data
                        <input
                            type="date"
                            value={data}
                            onChange={(event) => setData(event.target.value)}
                            required
                        />
                    </label>
                </div>

                <label className="evolucao-campo evolucao-registro">
                    Registro de evolução
                    <textarea
                        rows="6"
                        value={registro}
                        onChange={(event) => setRegistro(event.target.value)}
                        required
                    />
                </label>

                {mensagem && <p className="evolucao-mensagem" role="status">{mensagem}</p>}

                <button type="submit" className="evolucao-botao evolucao-botao-principal">
                    Registrar evolução
                </button>
            </form>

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