
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Chamada.css'

const alunosExemplo = [
    { id: 1, nome: 'Ana Oliveira' },
    { id: 2, nome: 'Carlos Santos' },
    { id: 3, nome: 'Maria Souza' },
    { id: 4, nome: 'Pedro Costa' },
    { id: 5, nome: 'Julia Ferreira' },
]

const atividades = [
    'Judô',
    'Robótica',
    'Informática',
    'Atletismo',
    'Vôlei',
]

function Chamada() {
    const navigate = useNavigate()

    const [data, setData] = useState('')
    const [periodo, setPeriodo] = useState('Manhã')
    const [atividade, setAtividade] = useState('Robótica')
    const [presencas, setPresencas] = useState({})

    function alterarPresenca(id, presente) {
        setPresencas((anterior) => ({
            ...anterior,
            [id]: presente,
        }))
    }

    const presentes = Object.values(presencas).filter(
        (presente) => presente === true
    ).length

    const ausentes = Object.values(presencas).filter(
        (presente) => presente === false
    ).length

    return (
        <section className="chamada-page">
            <div className="chamada-heading">
                <h1>Chamada</h1>
                <p>
                    Registre a frequência das crianças e adolescentes
                    nas atividades do SCFV.
                </p>
            </div>

            <div className="chamada-filtros">
                <label className="chamada-field">
                    <span>Data da chamada</span>
                    <input
                        type="date"
                        value={data}
                        onChange={(e) => setData(e.target.value)}
                    />
                </label>

                <label className="chamada-field">
                    <span>Período</span>
                    <select
                        value={periodo}
                        onChange={(e) => setPeriodo(e.target.value)}
                    >
                        <option value="Manhã">Manhã</option>
                        <option value="Tarde">Tarde</option>
                    </select>
                </label>

                <label className="chamada-field">
                    <span>Atividade</span>
                    <select
                        value={atividade}
                        onChange={(e) => setAtividade(e.target.value)}
                    >
                        {atividades.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="chamada-resumo">
                <div className="chamada-resumo-item">
                    <span>Alunos na lista</span>
                    <strong>{alunosExemplo.length}</strong>
                </div>

                <div className="chamada-resumo-item">
                    <span>Presentes marcados</span>
                    <strong>{presentes}</strong>
                </div>

                <div className="chamada-resumo-item">
                    <span>Ausentes marcados</span>
                    <strong>{ausentes}</strong>
                </div>
            </div>

            <div className="chamada-lista">
                <div className="chamada-lista-heading">
                    <div>
                        <h2>Lista de alunos</h2>
                        <p>
                            {atividade} — {periodo}
                        </p>
                    </div>
                </div>

                <div className="chamada-table-wrapper">
                    <table className="chamada-table">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Presença</th>
                            </tr>
                        </thead>

                        <tbody>
                            {alunosExemplo.map((aluno) => (
                                <tr key={aluno.id}>
                                    <td>{aluno.nome}</td>

                                    <td>
                                        <div className="chamada-opcoes">
                                            <label>
                                                <input
                                                    type="radio"
                                                    name={`presenca-${aluno.id}`}
                                                    checked={
                                                        presencas[aluno.id] === true
                                                    }
                                                    onChange={() =>
                                                        alterarPresenca(
                                                            aluno.id,
                                                            true
                                                        )
                                                    }
                                                />
                                                Presente
                                            </label>

                                            <label>
                                                <input
                                                    type="radio"
                                                    name={`presenca-${aluno.id}`}
                                                    checked={
                                                        presencas[aluno.id] === false
                                                    }
                                                    onChange={() =>
                                                        alterarPresenca(
                                                            aluno.id,
                                                            false
                                                        )
                                                    }
                                                />
                                                Ausente
                                            </label>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {alunosExemplo.length === 0 && (
                                <tr>
                                    <td colSpan="2" className="chamada-vazia">
                                        Nenhum aluno disponível para esta chamada.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="chamada-acoes">
                <button
                    className="chamada-button chamada-button-primary"
                    onClick={() =>
                        window.alert(
                            'A gravação da chamada será implementada na integração com o backend.'
                        )
                    }
                >
                    Registrar chamada
                </button>

                <button
                    className="chamada-button chamada-button-secondary"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>
            </div>
        </section>
    )
}

export default Chamada
