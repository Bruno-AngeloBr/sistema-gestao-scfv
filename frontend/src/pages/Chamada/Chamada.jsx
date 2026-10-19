
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Chamada.css'

// Dados fictícios para testar os filtros.
// Depois, os alunos e suas atividades virão do backend.
const alunosExemplo = [
    { id: 1, nome: 'Ana Oliveira', atividade: 'Robótica', periodo: 'Manhã' },
    { id: 2, nome: 'Carlos Santos', atividade: 'Judô', periodo: 'Tarde' },
    { id: 3, nome: 'Maria Souza', atividade: 'Informática', periodo: 'Manhã' },
    { id: 4, nome: 'Pedro Costa', atividade: 'Vôlei', periodo: 'Tarde' },
    { id: 5, nome: 'Julia Ferreira', atividade: 'Atletismo', periodo: 'Manhã' },
    { id: 6, nome: 'Lucas Almeida', atividade: 'Robótica', periodo: 'Manhã' },
    { id: 7, nome: 'Beatriz Lima', atividade: 'Judô', periodo: 'Tarde' },
    { id: 8, nome: 'Gabriel Martins', atividade: 'Informática', periodo: 'Manhã' },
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

    // Cada combinação de data, atividade e período possui
    // suas próprias marcações de presença.
    const [chamadas, setChamadas] = useState({})

    const chaveChamada = `${data}|${atividade}|${periodo}`
    const presencas = chamadas[chaveChamada] || {}

    // Mostra apenas alunos da atividade e do período selecionados.
    const alunosFiltrados = alunosExemplo.filter(
        (aluno) =>
            aluno.atividade === atividade &&
            aluno.periodo === periodo
    )

    function alterarPresenca(id, presente) {
        setChamadas((anteriores) => ({
            ...anteriores,
            [chaveChamada]: {
                ...(anteriores[chaveChamada] || {}),
                [id]: presente,
            },
        }))
    }

    const presentes = alunosFiltrados.filter(
        (aluno) => presencas[aluno.id] === true
    ).length

    const ausentes = alunosFiltrados.filter(
        (aluno) => presencas[aluno.id] === false
    ).length

    const pendentes = alunosFiltrados.length - presentes - ausentes

    function registrarChamada() {
        if (!data) {
            window.alert('Selecione a data da chamada.')
            return
        }

        if (alunosFiltrados.length === 0) {
            window.alert('Não há alunos para registrar nesta atividade e período.')
            return
        }

        if (pendentes > 0) {
            window.alert(
                `Ainda faltam ${pendentes} aluno(s) para marcar. Informe se cada aluno está presente ou ausente.`
            )
            return
        }

        // Por enquanto, os dados ficam apenas no estado do React.
        // A gravação permanente será implementada com o backend.
        window.alert(
            `Chamada conferida!\n\nData: ${data}\nAtividade: ${atividade}\nPeríodo: ${periodo}\nPresentes: ${presentes}\nAusentes: ${ausentes}\n\nA gravação permanente será implementada na integração com o backend.`
        )
    }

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
                    <strong>{alunosFiltrados.length}</strong>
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
                            {data ? ` — ${data}` : ' — selecione a data'}
                        </p>
                    </div>

                    <span className="chamada-pendentes">
                        Pendentes: {pendentes}
                    </span>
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
                            {alunosFiltrados.map((aluno) => (
                                <tr key={aluno.id}>
                                    <td>{aluno.nome}</td>

                                    <td>
                                        <div className="chamada-opcoes">
                                            <label>
                                                <input
                                                    type="radio"
                                                    name={`presenca-${chaveChamada}-${aluno.id}`}
                                                    checked={presencas[aluno.id] === true}
                                                    onChange={() =>
                                                        alterarPresenca(aluno.id, true)
                                                    }
                                                />
                                                Presente
                                            </label>

                                            <label>
                                                <input
                                                    type="radio"
                                                    name={`presenca-${chaveChamada}-${aluno.id}`}
                                                    checked={presencas[aluno.id] === false}
                                                    onChange={() =>
                                                        alterarPresenca(aluno.id, false)
                                                    }
                                                />
                                                Ausente
                                            </label>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {alunosFiltrados.length === 0 && (
                                <tr>
                                    <td colSpan="2" className="chamada-vazia">
                                        Nenhum aluno de exemplo está cadastrado
                                        nesta atividade e período.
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
                    onClick={registrarChamada}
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
