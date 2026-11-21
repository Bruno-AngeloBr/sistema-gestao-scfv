
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './RelatorioFrequencia.css'

function RelatorioFrequencia() {
    const navigate = useNavigate()

    const [matriculas, setMatriculas] = useState([])
    const [matriculaId, setMatriculaId] = useState('')
    const [frequencia, setFrequencia] = useState(null)

    const [carregando, setCarregando] = useState(true)
    const [consultando, setConsultando] = useState(false)
    const [erro, setErro] = useState('')

    useEffect(() => {
        async function carregarMatriculas() {
            try {
                const resposta = await requisicaoApi('/api/Matriculas')

                const lista = Array.isArray(resposta)
                    ? resposta
                    : resposta?.data ?? []

                setMatriculas(lista)
            } catch (error) {
                console.error('Erro ao carregar matrículas:', error)
                setErro(error.message || 'Não foi possível carregar os alunos.')
            } finally {
                setCarregando(false)
            }
        }

        carregarMatriculas()
    }, [])

    async function consultarFrequencia(id = matriculaId) {
        if (!id) {
            setErro('Selecione um aluno.')
            return
        }

        try {
            setConsultando(true)
            setErro('')
            setFrequencia(null)

            const resposta = await requisicaoApi(
                `/api/Chamadas/frequencia/${id}`
            )

            setFrequencia(resposta)
        } catch (error) {
            console.error('Erro ao consultar frequência:', error)
            setErro(error.message || 'Não foi possível consultar a frequência.')
        } finally {
            setConsultando(false)
        }
    }

    function selecionarAluno(valor) {
        setMatriculaId(valor)
        setFrequencia(null)
        setErro('')
    }

    return (
        <section className="relatorio-frequencia-page">
            <div className="relatorio-frequencia-heading">
                <div>
                    <h1>Relatório de Frequência</h1>
                    <p>Consulte a frequência geral do aluno em todas as atividades.</p>
                </div>
            </div>

            <div className="relatorio-frequencia-filtro">
                <label>
                    <span>Selecionar aluno</span>

                    <select
                        value={matriculaId}
                        onChange={(e) => selecionarAluno(e.target.value)}
                        disabled={carregando}
                    >
                        <option value="">
                            {carregando ? 'Carregando alunos...' : 'Selecione um aluno'}
                        </option>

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

                <button
                    type="button"
                    onClick={() => consultarFrequencia()}
                    disabled={!matriculaId || consultando}
                >
                    {consultando ? 'Consultando...' : 'Consultar frequência'}
                </button>
            </div>

            {erro && (
                <p className="relatorio-frequencia-erro">{erro}</p>
            )}

            {frequencia && (
                <div className="relatorio-frequencia-resultado">
                    <h2>{frequencia.nomeCompleto}</h2>

                    <div className="frequencia-percentual">
                        <span>Frequência geral</span>
                        <strong>{frequencia.percentualFrequencia}%</strong>
                    </div>

                    <div className="frequencia-indicadores">
                        <div>
                            <span>Total de aulas</span>
                            <strong>{frequencia.totalAulas}</strong>
                        </div>

                        <div>
                            <span>Presenças</span>
                            <strong>{frequencia.presencas}</strong>
                        </div>

                        <div>
                            <span>Ausências</span>
                            <strong>{frequencia.ausencias}</strong>
                        </div>
                    </div>
                </div>
            )}

            <div className="relatorio-frequencia-acoes">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>
            </div>
        </section>
    )
}

export default RelatorioFrequencia
