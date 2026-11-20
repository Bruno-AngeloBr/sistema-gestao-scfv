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
    const [participante, setParticipante] = useState('')
    const [data, setData] = useState('')
    const [registro, setRegistro] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [seletorAberto, setSeletorAberto] = useState(false)

    useEffect(() => {
        async function carregarParticipantes() {
            try {
                setCarregando(true)
                setErro('')

                const [respostaMatriculas, respostaTurmas] = await Promise.all([
                    requisicaoApi('/api/Matriculas?status=0'),
                    requisicaoApi('/api/Turmas')
                ])

                const lista = respostaMatriculas.map((matricula) => {
                    const crianca =
                        matricula.crianca ?? matricula.Crianca

                    const turma = respostaTurmas.find(
                        (item) => item.turmaId === matricula.turmaId
                    )

                    return {
                        id: crianca.criancaId,
                        nome: crianca.nomeCompleto,
                        nomeTurma: turma?.nome ?? 'Sem turma'
                    }
                })

                lista.sort((a, b) =>
                    a.nome.localeCompare(b.nome, 'pt-BR')
                )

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

    function formatarData(data) {
        return new Date(data).toLocaleDateString('pt-BR')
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
                        <div className="seletor-participante">
                            <button
                                type="button"
                                className="seletor-participante-botao"
                                onClick={() => setSeletorAberto(!seletorAberto)}
                            >
                                <span>
                                    {participantes.find(
                                        (item) => String(item.id) === String(participante)
                                    )?.nome || 'Selecione uma criança'}
                                </span>

                                <span>{seletorAberto ? '▲' : '▼'}</span>
                            </button>

                            {seletorAberto && (
                                <div className="seletor-participante-lista">
                                    {participantes.map((item) => (
                                        <button
                                            type="button"
                                            key={item.id}
                                            className={`seletor-participante-opcao ${
                                                String(participante) === String(item.id)
                                                    ? 'selecionado'
                                                    : ''
                                            }`}
                                            onClick={() => {
                                                setParticipante(String(item.id))
                                                setSeletorAberto(false)
                                            }}
                                        >
                                            <span className="participante-nome">
                                                {item.nome}
                                            </span>

                                            <span className="participante-detalhes">
                                                {item.nomeTurma} - ID: {item.id}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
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

                {erro && (
                    <p className="evolucao-mensagem" role="alert">
                        {erro}
                    </p>
                )}

                <button type="submit" className="evolucao-botao evolucao-botao-principal">
                    Registrar evolução
                </button>
            </form>

            <div className="evolucao-lista">
                <h2>Registros de evolução</h2>

                {evolucoes.length === 0 ? (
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
                                {evolucoes.map((evolucao) => (
                                    <tr key={evolucao.evolucaoId}>
                                        <td>{evolucao.nomeCrianca}</td>
                                        <td>{formatarData(evolucao.dataRegistro)}</td>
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