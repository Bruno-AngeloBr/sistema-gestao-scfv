
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './Declaracoes.css'

function Declaracoes() {
    const [matriculas, setMatriculas] = useState([])
    const [alunoId, setAlunoId] = useState('')
    const [tipo, setTipo] = useState('matricula')
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')
    const [frequenciaReal, setFrequenciaReal] = useState(null)

    useEffect(() => {
        async function carregarMatriculas() {
            try {
                setCarregando(true)
                setErro('')

                const resposta = await requisicaoApi('/api/Matriculas')

                const lista = Array.isArray(resposta)
                    ? resposta
                    : resposta?.data ?? []

                setMatriculas(lista)
            } catch (error) {
                console.error('Erro ao carregar matrículas:', error)
                setErro(error.message || 'Não foi possível carregar as matrículas.')
            } finally {
                setCarregando(false)
            }
        }

        carregarMatriculas()
    }, [])

    const alunoSelecionado = matriculas.find(
        (matricula) => matricula.matriculaId === Number(alunoId)
    )

    useEffect(() => {
        async function carregarFrequencia() {
            setFrequenciaReal(null)

            if (!alunoSelecionado?.matriculaId) return

            try {
                const resposta = await requisicaoApi(
                    `/api/Chamadas/frequencia/${alunoSelecionado.matriculaId}`
                )

                setFrequenciaReal(resposta.percentualFrequencia)

            } catch (error) {
                console.error('Erro ao buscar frequência:', error)
            }
        }

        carregarFrequencia()
    }, [alunoSelecionado?.matriculaId])

    useEffect(() => {
        async function carregarPeriodo() {
            setPeriodoInstituicao('não informado')

            if (!alunoSelecionado?.turmaId) return

            try {
                const resposta = await requisicaoApi(
                    `/api/Turmas/${alunoSelecionado.turmaId}/matriculas`
                )

                const matriculasTurma = Array.isArray(resposta)
                    ? resposta
                    : resposta?.data ?? []

                const matricula = matriculasTurma.find(
                    m => m.matriculaId === alunoSelecionado.matriculaId
                )

                const atividades = matricula?.atividades ?? []

                const atividade = atividades.find(a => a.ativa) ?? atividades[0]

                const periodo = atividade?.periodo?.toLowerCase()

                if (periodo === 'manha' || periodo === 'manhã') {
                    setPeriodoInstituicao('manhã')
                } else if (periodo === 'tarde') {
                    setPeriodoInstituicao('tarde')
                }

            } catch (error) {
                console.error('Erro ao buscar período das atividades:', error)
            }
        }

        carregarPeriodo()
    }, [alunoSelecionado])

    const [periodoInstituicao, setPeriodoInstituicao] = useState('não informado')

    function imprimirDeclaracao() {
        if (!alunoSelecionado) {
            window.alert('Selecione uma criança ou adolescente primeiro.')
            return
        }

        window.print()
    }

    return (
        <section className="declaracoes-page">
            <header className="declaracoes-heading">
                <h1>Declarações</h1>
                <p>
                    Prepare declarações de matrícula e frequência
                    dos participantes do SCFV.
                </p>
            </header>

            <div className="declaracoes-configuracao">
                <h2>Dados da declaração</h2>

                <div className="declaracoes-form-grid">
                    <label className="declaracoes-field">
                        <span>Criança/adolescente</span>

                        <select
                            value={alunoId}
                            onChange={(e) => setAlunoId(e.target.value)}
                        >
                            <option value="">Selecione um participante</option>
                            {matriculas.map((matricula) => (
                                <option
                                    key={matricula.matriculaId}
                                    value={matricula.matriculaId}
                                >
                                    {matricula.crianca?.nomeCompleto ?? 'Nome não informado'}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="declaracoes-field">
                        <span>Tipo de declaração</span>

                        <select
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                        >
                            <option value="matricula">
                                Declaração de matrícula
                            </option>

                            <option value="frequencia">
                                Declaração de frequência
                            </option>
                        </select>
                    </label>
                </div>
                {carregando ? (
                    <p className="declaracoes-nota">Carregando participantes...</p>
                ) : erro ? (
                    <p className="declaracoes-nota">{erro}</p>
                ) : (
                    <p className="declaracoes-nota">
                        Selecione um participante com matrícula cadastrada.
                    </p>
                )}
            </div>

            <div className="declaracoes-documento">
                <div className="declaracoes-documento-topo">
                    <div className="declaracoes-logo">
                        <span>S</span><span>C</span><span>F</span><span>V</span>
                    </div>

                    <div className="declaracoes-instituicao">
                        <h2>FUNDAÇÃO AMIGOS DE JOÃO BIDÚ</h2>
                        <p>
                            Serviço de Convivência e Fortalecimento
                            de Vínculos — SCFV
                        </p>
                    </div>
                </div>

                <div className="declaracoes-conteudo">
                    <h1>
                        {tipo === 'matricula'
                            ? 'DECLARAÇÃO DE MATRÍCULA'
                            : 'DECLARAÇÃO DE FREQUÊNCIA'}
                    </h1>

                    {!alunoSelecionado ? (
                        <p className="declaracoes-placeholder">
                            Selecione um participante acima para
                            visualizar a declaração.
                        </p>
                    ) : (
                        <>
                            {tipo === 'matricula' ? (
                                <p className="declaracoes-texto">
                                    Declaramos que <strong>{alunoSelecionado.crianca?.nomeCompleto ?? 'Nome não informado'}</strong>,
                                    nascido(a) em{' '}
                                    <strong>{alunoSelecionado.crianca?.dataNascimento
                                    ? new Date(alunoSelecionado.crianca.dataNascimento).toLocaleDateString('pt-BR', {
                                        timeZone: 'UTC'
                                    })
                                    : 'Não informado'}</strong>,
                                    frequenta o Serviço de Convivência e
                                    Fortalecimento de Vínculos (SCFV) da
                                    Fundação Amigos de João Bidú, no período da{' '}
                                    <strong>
                                        {periodoInstituicao}
                                    </strong>
                                </p>
                            ) : (
                                <p className="declaracoes-texto">
                                    Declaramos que <strong>{alunoSelecionado.crianca?.nomeCompleto ?? 'Nome não informado'}</strong>,
                                    nascido(a) em{' '}
                                    <strong>{alunoSelecionado.crianca?.dataNascimento
                                    ? new Date(alunoSelecionado.crianca.dataNascimento).toLocaleDateString('pt-BR', {
                                        timeZone: 'UTC'
                                    })
                                    : 'Não informado'}</strong>,
                                    frequenta o Serviço de Convivência e
                                    Fortalecimento de Vínculos (SCFV) da
                                    Fundação Amigos de João Bidú, no período
                                    da <strong>{periodoInstituicao}</strong>,
                                    com frequência de{' '}
                                    <strong>
                                        {frequenciaReal !== null
                                            ? `${frequenciaReal}%`
                                            : 'Sem registros de frequência'}
                                    </strong>.
                                </p>
                            )}
                            <div className="declaracoes-local-data">
                                Bauru, ____ de __________________ de ______.
                            </div>

                            <div className="declaracoes-assinatura">
                                <div />
                                <p>Assinatura do responsável pela instituição</p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="declaracoes-acoes">
                <button
                    type="button"
                    className="declaracoes-button secondary"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>

                <button
                    type="button"
                    className="declaracoes-button primary"
                    onClick={imprimirDeclaracao}
                    disabled={!alunoSelecionado}
                >
                    Imprimir declaração
                </button>
            </div>
        </section>
    )
}

export default Declaracoes
