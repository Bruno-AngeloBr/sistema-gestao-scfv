import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Chamada.css'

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

const atividades = ['Judô', 'Robótica', 'Informática', 'Atletismo', 'Vôlei']

function Chamada() {
    const navigate = useNavigate()
    const [data, setData] = useState('')
    const [periodo, setPeriodo] = useState('Manhã')
    const [atividade, setAtividade] = useState('Robótica')
    const [chamadas, setChamadas] = useState({})

    const chaveChamada = `${data}|${atividade}|${periodo}`
    const presencas = chamadas[chaveChamada] || {}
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
            window.alert(
                'Não há alunos para registrar nesta atividade e período.'
            )
            return
        }

        if (pendentes > 0) {
            window.alert(
                `Ainda faltam ${pendentes} aluno(s) para marcar. Informe se cada aluno está presente ou ausente.`
            )
            return
        }

        window.alert(
            `Chamada conferida!\n\nData: ${data}\nAtividade: ${atividade}\nPeríodo: ${periodo}\nPresentes: ${presentes}\nAusentes: ${ausentes}\n\nA gravação permanente será implementada na integração com o backend.`
        )
    }

    return (
        <section className="chamada-page">
            <header className="chamada-heading">
                <h1>CHAMADA</h1>
            </header>

            <div className="chamada-layout">
                <aside className="chamada-filtros" aria-label="Filtros da chamada">
                    <h2>Filtrar</h2>

                    <label className="chamada-field" htmlFor="chamada-atividade">
                        Atividades
                        <select
                            id="chamada-atividade"
                            value={atividade}
                            onChange={(event) =>
                                setAtividade(event.target.value)
                            }
                        >
                            {atividades.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="chamada-field" htmlFor="chamada-periodo">
                        Período
                        <select
                            id="chamada-periodo"
                            value={periodo}
                            onChange={(event) =>
                                setPeriodo(event.target.value)
                            }
                        >
                            <option value="Manhã">Manhã</option>
                            <option value="Tarde">Tarde</option>
                        </select>
                    </label>

                    <label className="chamada-field" htmlFor="chamada-data">
                        Data
                        <input
                            id="chamada-data"
                            type="date"
                            value={data}
                            onChange={(event) => setData(event.target.value)}
                        />
                    </label>
                </aside>

                <div className="chamada-conteudo">
                    <div className="chamada-lista-heading">
                        <div>
                            <h2>Lista de participantes</h2>
                            <p>
                                {atividade} — {periodo}
                                {data ? ` — ${data}` : ''}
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
                                    <th scope="col">Nome</th>
                                    <th scope="col">Presente?</th>
                                    <th scope="col">SIM</th>
                                    <th scope="col">NÃO</th>
                                </tr>
                            </thead>

                            <tbody>
                                {alunosFiltrados.map((aluno) => (
                                    <tr key={aluno.id}>
                                        <td>{aluno.nome}</td>
                                        <td className="chamada-status">
                                            <span className="chamada-sr-only">
                                                {presencas[aluno.id] === true
                                                    ? 'Presente'
                                                    : presencas[aluno.id] === false
                                                      ? 'Ausente'
                                                      : 'Não marcado'}
                                            </span>
                                        </td>
                                        <td className="chamada-marcacao">
                                            <input
                                                type="radio"
                                                name={`presenca-${chaveChamada}-${aluno.id}`}
                                                checked={
                                                    presencas[aluno.id] === true
                                                }
                                                onChange={() =>
                                                    alterarPresenca(
                                                        aluno.id,
                                                        true
                                                    )
                                                }
                                                aria-label={`${aluno.nome}: presente`}
                                            />
                                        </td>
                                        <td className="chamada-marcacao">
                                            <input
                                                type="radio"
                                                name={`presenca-${chaveChamada}-${aluno.id}`}
                                                checked={
                                                    presencas[aluno.id] === false
                                                }
                                                onChange={() =>
                                                    alterarPresenca(
                                                        aluno.id,
                                                        false
                                                    )
                                                }
                                                aria-label={`${aluno.nome}: ausente`}
                                            />
                                        </td>
                                    </tr>
                                ))}

                                {alunosFiltrados.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="chamada-vazia">
                                            Nenhum aluno cadastrado para esta
                                            atividade e período.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="chamada-resumo" aria-live="polite">
                        <span>Presentes: <strong>{presentes}</strong></span>
                        <span>Ausentes: <strong>{ausentes}</strong></span>
                    </div>

                    <div className="chamada-acoes">
                        <button
                            type="button"
                            className="chamada-button chamada-button-primary"
                            onClick={registrarChamada}
                        >
                            Registrar chamada
                        </button>
                        <button
                            type="button"
                            className="chamada-button chamada-button-secondary"
                            onClick={() => navigate(-1)}
                        >
                            Voltar
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Chamada
