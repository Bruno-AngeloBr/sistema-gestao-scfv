import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './Evolucao.css'

function Evolucao() {
    const navigate = useNavigate()

    const [evolucoes, setEvolucoes] = useState([])
    const [participantes, setParticipantes] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')
    const [busca, setBusca] = useState('')
    const [ordem, setOrdem] = useState('az')
    const [participante, setParticipante] = useState('')
    const [data, setData] = useState('')
    const [registro, setRegistro] = useState('')
    const [mensagem, setMensagem] = useState('')

    const evolucoesFiltradas = evolucoes
        .filter((evolucao) =>
            (evolucao.nomeCrianca || '')
                .toLocaleLowerCase('pt-BR')
                .includes(busca.toLocaleLowerCase('pt-BR'))
        )
        .sort((a, b) => {
            const comparacao = (a.nomeCrianca || '').localeCompare(
                b.nomeCrianca || '',
                'pt-BR'
            )

            return ordem === 'az' ? comparacao : -comparacao
        })

    useEffect(() => {
        async function carregarParticipantes() {
            try {
                setCarregando(true)
                setErro('')

                const resposta = await requisicaoApi('/api/Matriculas?status=0')

                const lista = resposta.map((matricula) => ({
                    id:
                        matricula.crianca?.criancaId ??
                        matricula.Crianca?.CriancaId,
                    nome:
                        matricula.crianca?.nomeCompleto ??
                        matricula.Crianca?.NomeCompleto
                }))

                setParticipantes(lista)

            } catch (erro) {
                console.error('Erro ao carregar participantes:', erro)
                setErro(erro.message || 'Não foi possível carregar os participantes.')
            } finally {
                setCarregando(false)
            }
        }

        carregarParticipantes()
    }, [])

    useEffect(() => {
        async function carregarEvolucoes() {
            if (!participante) {
                setEvolucoes([])
                return
            }

            try {
                setErro('')

                const resposta = await requisicaoApi(
                    `/api/Evolucoes/crianca/${participante}`
                )

                setEvolucoes(resposta)

            } catch (erro) {
                console.error('Erro ao carregar evoluções:', erro)
                setErro(erro.message || 'Não foi possível carregar o histórico.')
                setEvolucoes([])
            }
        }

        carregarEvolucoes()
    }, [participante])

    async function registrarEvolucao(event) {
        event.preventDefault()

        try {
            setMensagem('')
            setErro('')

            await requisicaoApi('/api/Evolucoes', {
                method: 'POST',
                body: JSON.stringify({
                    criancaId: Number(participante),
                    registro: registro.trim()
                })
            })

            setMensagem('Evolução registrada com sucesso!')
            setRegistro('')

            // Atualiza o histórico da criança selecionada
            const resposta = await requisicaoApi(
                `/api/Evolucoes/crianca/${participante}`
            )

            setEvolucoes(resposta)

        } catch (erro) {
            console.error('Erro ao registrar evolução:', erro)
            setErro(erro.message || 'Não foi possível registrar a evolução.')
        }
    }

    function formatarDataHora(data) {
        return new Date(data).toLocaleString('pt-BR')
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

                            {participantes.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.nome}
                                </option>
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
                        {participante
                            ? 'Nenhum registro de evolução encontrado para esta criança.'
                            : 'Selecione uma criança para consultar seu histórico.'}
                    </p>
                ) : (
                    <div className="evolucao-tabela-container">
                        <table className="evolucao-tabela">
                            <thead>
                                <tr>
                                    <th>Participante</th>
                                    <th>Data</th>
                                    <th>Responsável pelo registro</th>
                                    <th>Registro</th>
                                </tr>
                            </thead>
                            <tbody>
                                {evolucoesFiltradas.map((evolucao) => (
                                    <tr key={evolucao.evolucaoId}>
                                        <td>{evolucao.nomeCrianca}</td>
                                        <td>{formatarDataHora(evolucao.dataRegistro)}</td>
                                        <td>{evolucao.nomeUsuario}</td>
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