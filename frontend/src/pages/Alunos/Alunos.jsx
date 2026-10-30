
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './Alunos.css'

function Alunos() {
    const navigate = useNavigate()

    const [matriculas, setMatriculas] = useState([])
    const [ordem, setOrdem] = useState('az')
    const [filtro, setFiltro] = useState('')
    const [buscaNome, setBuscaNome] = useState('')
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')

    useEffect(() => {
        async function carregarMatriculas() {
            try {
                setCarregando(true)
                setErro('')

                const resposta = await requisicaoApi('/api/Matriculas')

                // Aceita tanto uma lista direta quanto uma lista dentro de "data".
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

    const alunosFiltrados = matriculas
        .filter((matricula) => {
            const turma = matricula.turma?.nome ?? 
                (matricula.turmaId ? `Turma ${matricula.turmaId}` : 'Sem turma atribuída')

            return turma.toLowerCase().includes(filtro.toLowerCase())
        })
        .filter((matricula) =>
            (matricula.crianca?.nomeCompleto ?? '')
                .toLowerCase()
                .includes(buscaNome.toLowerCase())
        )
        .sort((a, b) => {
            const nomeA = a.crianca?.nomeCompleto ?? ''
            const nomeB = b.crianca?.nomeCompleto ?? ''

            const comparacao = nomeA.localeCompare(nomeB, 'pt-BR')

            return ordem === 'az' ? comparacao : -comparacao
        })

    function formatarData(data) {
        if (!data) return '-'

        return new Date(data).toLocaleDateString('pt-BR', {
            timeZone: 'UTC'
        })
    }

    function obterTurma(matricula) {
        return matricula.turma?.nome ??
            (matricula.turmaId ? `Turma ${matricula.turmaId}` : 'Sem turma atribuída')
    }

    function visualizarMatricula(id) {
        navigate(`/alunos/${id}`)
    }

    return (
        <section className="alunos-page">
            <div className="alunos-heading">
                <div>
                    <h1 className="alunos-title">
                        Lista de Crianças/Adolescentes
                    </h1>

                    <p className="alunos-subtitle">
                        Consulte e organize os alunos cadastrados.
                    </p>
                </div>

                <span className="alunos-count">
                    {alunosFiltrados.length}{' '}
                    {alunosFiltrados.length === 1 ? 'aluno' : 'alunos'}
                </span>
            </div>

            <div className="alunos-filters">
                <label className="alunos-field">
                    <span>Ordenar por nome</span>

                    <select
                        value={ordem}
                        onChange={(e) => setOrdem(e.target.value)}
                    >
                        <option value="az">A a Z</option>
                        <option value="za">Z a A</option>
                    </select>
                </label>

                <label className="alunos-field">
                    <span>Filtrar por turma ou atividade</span>

                    <input
                        type="text"
                        value={filtro}
                        onChange={(e) => setFiltro(e.target.value)}
                        placeholder="Ex.: Turma 1, Sem turma..."
                    />
                </label>

                <label className="alunos-field">
                    <span>Buscar nome</span>

                    <input
                        type="text"
                        value={buscaNome}
                        onChange={(e) => setBuscaNome(e.target.value)}
                        placeholder="Digite o nome do aluno..."
                    />
                </label>
            </div>

            <div className="alunos-results">
                <h2>Alunos cadastrados</h2>

                {carregando ? (
                    <p>Carregando matrículas...</p>
                ) : erro ? (
                    <p className="alunos-no-results">{erro}</p>
                ) : (
                    <div className="alunos-table-wrapper">
                        <table className="alunos-table">
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Data de nascimento</th>
                                    <th>Turma / Atividade</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                {alunosFiltrados.map((matricula) => (
                                    <tr key={matricula.matriculaId}>
                                        <td className="alunos-name">
                                            {matricula.crianca?.nomeCompleto ?? 'Nome não informado'}
                                        </td>

                                        <td>
                                            {formatarData(matricula.crianca?.dataNascimento)}
                                        </td>

                                        <td>{obterTurma(matricula)}</td>

                                        <td>
                                            <button
                                                className="alunos-detail-button"
                                                onClick={() => visualizarMatricula(matricula.matriculaId)}
                                            >
                                                Ver detalhes
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {alunosFiltrados.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="alunos-no-results">
                                            Nenhum aluno encontrado.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="alunos-actions">
                <button
                    className="alunos-button alunos-button-primary"
                    onClick={() => window.print()}
                >
                    Imprimir
                </button>

                <button
                    className="alunos-button alunos-button-secondary"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>
            </div>
        </section>
    )
}

export default Alunos
