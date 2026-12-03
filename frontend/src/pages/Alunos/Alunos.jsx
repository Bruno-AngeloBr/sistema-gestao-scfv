
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './Alunos.css'

function Alunos() {
    const navigate = useNavigate()

    const usuarioLogado = JSON.parse(
        sessionStorage.getItem('usuario') || 'null'
    )

    const ehCoordenacao = Number(usuarioLogado?.perfil) === 1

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
            // Ordenação numérica por ID
            if (ordem === 'idAsc') {
                return a.matriculaId - b.matriculaId
            }

            if (ordem === 'idDesc') {
                return b.matriculaId - a.matriculaId
            }

            // Ordenação alfabética por nome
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

    async function excluirMatricula(id) {
        const confirmar = window.confirm(
            'Tem certeza que deseja excluir esta ficha de matrícula? Esta ação não poderá ser desfeita.'
        )

        if (!confirmar) return

        try {
            await requisicaoApi(`/api/Matriculas/${id}`, {
                method: 'DELETE'
            })

            alert('Ficha de matrícula excluída com sucesso!')

            const resposta = await requisicaoApi('/api/Matriculas')

            const lista = Array.isArray(resposta)
                ? resposta
                : resposta?.data ?? []

            setMatriculas(lista)
        } catch (error) {
            console.error('Erro ao excluir matrícula:', error)

            alert(error.message || 'Não foi possível excluir a ficha de matrícula.')
        }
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
                    <span>Ordenar por</span>

                    <select
                        value={ordem}
                        onChange={(e) => setOrdem(e.target.value)}
                    >
                        <option value="az">Nome (A a Z)</option>
                        <option value="za">Nome (Z a A)</option>
                        <option value="idAsc">ID (menor para maior)</option>
                        <option value="idDesc">ID (maior para menor)</option>
                    </select>
                </label>

                <label className="alunos-field">
                    <span>Filtrar por turma</span>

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
                                    <th>ID</th>
                                    <th>Nome</th>
                                    <th>Status da matrícula</th>
                                    <th>Data de nascimento</th>
                                    <th>Turma</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                {alunosFiltrados.map((matricula) => {
                                    const valorStatus = matricula.status ?? matricula.Status
                                    const status = valorStatus === 0 || valorStatus === '0'
                                        ? 'Ativa'
                                        : valorStatus === 1 || valorStatus === '1'
                                            ? 'Encerrada'
                                            : 'Não informado'
                                    const statusNormalizado = status.toLowerCase()

                                    return (
                                        <tr key={matricula.matriculaId}>
                                            <td>{matricula.matriculaId}</td>
                                            <td className="alunos-name">
                                                {matricula.crianca?.nomeCompleto ?? 'Nome não informado'}
                                            </td>

                                            <td>
                                                <span className={`matricula-status ${
                                                    statusNormalizado === 'ativa'
                                                        ? 'ativa'
                                                        : statusNormalizado === 'encerrada'
                                                            ? 'encerrada'
                                                            : 'outro'
                                                }`}>
                                                    {status}
                                                </span>
                                            </td>

                                            <td>
                                                {formatarData(matricula.crianca?.dataNascimento)}
                                            </td>

                                            <td>{obterTurma(matricula)}</td>

                                            <td>
                                                <div className="alunos-row-actions">
                                                    <button
                                                        className="alunos-detail-button"
                                                        onClick={() => visualizarMatricula(matricula.matriculaId)}
                                                    >
                                                        Ver detalhes
                                                    </button>

                                                    {ehCoordenacao && status === 'Encerrada' && (
                                                        <button
                                                            className="alunos-delete-button"
                                                            onClick={() => excluirMatricula(matricula.matriculaId)}
                                                        >
                                                            Excluir
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                                {alunosFiltrados.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="alunos-no-results">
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
