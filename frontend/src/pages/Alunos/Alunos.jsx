
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Alunos.css'

const alunosExemplo = [
    {
        id: 1,
        nome: 'Ana Oliveira',
        nascimento: '15/03/2012',
        turma: 'Robótica - Manhã',
    },
    {
        id: 2,
        nome: 'Carlos Santos',
        nascimento: '22/08/2011',
        turma: 'Judô - Tarde',
    },
    {
        id: 3,
        nome: 'Maria Souza',
        nascimento: '10/01/2013',
        turma: 'Informática - Manhã',
    },
    {
        id: 4,
        nome: 'Pedro Costa',
        nascimento: '05/11/2012',
        turma: 'Vôlei - Tarde',
    },
    {
        id: 5,
        nome: 'Julia Ferreira',
        nascimento: '17/06/2011',
        turma: 'Atletismo - Manhã',
    },
]

function Alunos() {
    const navigate = useNavigate()

    const [ordem, setOrdem] = useState('az')
    const [filtro, setFiltro] = useState('')
    const [buscaNome, setBuscaNome] = useState('')

    const alunosFiltrados = alunosExemplo
        .filter((aluno) =>
            aluno.turma.toLowerCase().includes(filtro.toLowerCase())
        )
        .filter((aluno) =>
            aluno.nome.toLowerCase().includes(buscaNome.toLowerCase())
        )
        .sort((a, b) => {
            const comparacao = a.nome.localeCompare(b.nome, 'pt-BR')

            return ordem === 'az' ? comparacao : -comparacao
        })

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
                        placeholder="Ex.: Robótica, Manhã..."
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
                            {alunosFiltrados.map((aluno) => (
                                <tr key={aluno.id}>
                                    <td className="alunos-name">
                                        {aluno.nome}
                                    </td>

                                    <td>{aluno.nascimento}</td>

                                    <td>{aluno.turma}</td>

                                    <td>
                                        <button
                                            className="alunos-detail-button"
                                            onClick={() =>
                                                alert(
                                                    `Detalhes de ${aluno.nome} serão implementados posteriormente.`
                                                )
                                            }
                                        >
                                            Ver detalhes
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {alunosFiltrados.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="alunos-no-results"
                                    >
                                        Nenhum aluno encontrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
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
