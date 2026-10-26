
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { alunosExemplo } from '../../data/alunos'
import './Turmas.css'

const faixasEtarias = [
    '3 a 6 anos',
    '6 a 9 anos',
    '10 a 12 anos',
    '13 a 15 anos',
]

// Usuários fictícios para demonstração.
// Depois, essa lista deverá vir do backend.
const usuariosDisponiveis = [
    { id: 1, nome: 'Educador demonstrativo 1', perfil: 'Educadores' },
    { id: 2, nome: 'Educador demonstrativo 2', perfil: 'Educadores' },
]

const atividadesDisponiveis = [
    { nome: 'Judô', dia: 'SEG' },
    { nome: 'Robótica', dia: 'TER' },
    { nome: 'Informática', dia: 'QUA' },
    { nome: 'Atletismo', dia: 'QUI' },
    { nome: 'Vôlei', dia: 'SEX' },
]

const periodosDisponiveis = ['Manhã', 'Tarde']

const configuracaoInicial = atividadesDisponiveis.map((atividade) => ({
    ...atividade,
    periodo: '',
    vagasMaximas: '',
}))

const turmasIniciais = [
    {
        id: 1,
        faixaEtaria: '10 a 12 anos',
        educadorId: '1',
        atividades: [
            { nome: 'Robótica', dia: 'TER', periodo: 'Manhã', vagasMaximas: 20, vagasOcupadas: 2 },
        ],
    },
    {
        id: 2,
        faixaEtaria: '13 a 15 anos',
        educadorId: '2',
        atividades: [
            { nome: 'Judô', dia: 'SEG', periodo: 'Tarde', vagasMaximas: 30, vagasOcupadas: 5 },
        ],
    },
]

function Turmas() {
    const navigate = useNavigate()

    const [tela, setTela] = useState('inicio')
    const [turmas, setTurmas] = useState(turmasIniciais)
    const [mensagem, setMensagem] = useState('')
    const [filtroFaixa, setFiltroFaixa] = useState('')
    const [filtroEducador, setFiltroEducador] = useState('')
    const [filtroPeriodo, setFiltroPeriodo] = useState('')
    const [buscaAluno, setBuscaAluno] = useState('')
    const [alunoInscricaoId, setAlunoInscricaoId] = useState('')
    const [turmaInscricao, setTurmaInscricao] = useState('')
    const [atividadesInscricao, setAtividadesInscricao] = useState([])

    const [formulario, setFormulario] = useState({
        faixaEtaria: '',
        educadorId: '',
        atividades: configuracaoInicial,
    })

    const turmaInscricaoAtual = turmas.find(
        (turma) => String(turma.id) === turmaInscricao
    )

    const alunosFiltrados = alunosExemplo.filter((aluno) =>
        aluno.nome.toLocaleLowerCase('pt-BR').includes(
            buscaAluno.trim().toLocaleLowerCase('pt-BR')
        )
    )

    const alunoInscricao = alunosExemplo.find(
        (aluno) => String(aluno.id) === alunoInscricaoId
    )

    const turmasFiltradas = turmas.filter((turma) => {
        const atendePeriodo = !filtroPeriodo || turma.atividades.some(
            (atividade) => atividade.periodo === filtroPeriodo
        )

        return (
            (!filtroFaixa || turma.faixaEtaria === filtroFaixa) &&
            (!filtroEducador || turma.educadorId === filtroEducador) &&
            atendePeriodo
        )
    })

    function atualizarDadosGerais(event) {
        const { name, value } = event.target

        setFormulario((anterior) => ({
            ...anterior,
            [name]: value,
        }))

        setMensagem('')
    }

    function atualizarAtividade(nomeAtividade, campo, valor) {
        setFormulario((anterior) => ({
            ...anterior,
            atividades: anterior.atividades.map((atividade) =>
                atividade.nome === nomeAtividade
                    ? { ...atividade, [campo]: valor }
                    : atividade
            ),
        }))

        setMensagem('')
    }

    function cadastrarTurma(event) {
        event.preventDefault()
        setMensagem('')

        const atividadesConfiguradas = formulario.atividades.filter(
            (atividade) => atividade.periodo && atividade.vagasMaximas !== ''
        )

        if (!formulario.faixaEtaria || !formulario.educadorId) {
            setMensagem('Selecione a faixa etária e o educador responsável.')
            return
        }

        if (atividadesConfiguradas.length === 0) {
            setMensagem('Configure pelo menos uma atividade, com período e vagas.')
            return
        }

        const vagasInvalidas = atividadesConfiguradas.some((atividade) => {
            const vagas = Number(atividade.vagasMaximas)
            return !Number.isInteger(vagas) || vagas < 1
        })

        if (vagasInvalidas) {
            setMensagem('Informe uma quantidade válida de vagas para cada atividade.')
            return
        }

        const novaTurma = {
            id: Date.now(),
            faixaEtaria: formulario.faixaEtaria,
            educadorId: formulario.educadorId,
            atividades: atividadesConfiguradas.map((atividade) => ({
                ...atividade,
                vagasMaximas: Number(atividade.vagasMaximas),
                vagasOcupadas: 0,
            })),
        }

        setTurmas((anteriores) => [...anteriores, novaTurma])

        setFormulario({
            faixaEtaria: '',
            educadorId: '',
            atividades: configuracaoInicial.map((atividade) => ({ ...atividade })),
        })

        setMensagem('Turma cadastrada nesta demonstração!')
    }

    function voltarInicio() {
        setTela('inicio')
        setMensagem('')
        setFiltroFaixa('')
        setFiltroEducador('')
        setFiltroPeriodo('')
        setBuscaAluno('')
        setAlunoInscricaoId('')
        setTurmaInscricao('')
        setAtividadesInscricao([])
    }

    function inscreverParticipante(event) {
        event.preventDefault()
        setMensagem('')

        if (
            !alunoInscricao ||
            !turmaInscricaoAtual ||
            atividadesInscricao.length === 0
        ) {
            setMensagem('Selecione um aluno, uma turma e pelo menos uma atividade.')
            return
        }

        setMensagem(
            `Seleção pronta para integração com o cadastro de ${alunoInscricao.nome}: ${atividadesInscricao.join(', ')}.`
        )
    }

    return (
        <main className="turmas-page">
            <header className="turmas-heading">
                <div>
                    <h1>Turmas</h1>
                    <p>Gerencie as turmas e as atividades do SCFV.</p>
                </div>

                {tela !== 'inicio' && (
                    <button
                        type="button"
                        className="turmas-botao turmas-botao-secundario"
                        onClick={voltarInicio}
                    >
                        Voltar
                    </button>
                )}
            </header>

            {tela === 'inicio' && (
                <section className="turmas-menu">
                    <div className="turmas-menu-icone" aria-hidden="true">
                        ▦
                    </div>

                    <h2>Gerenciar turmas</h2>
                    <p>Escolha uma opção para continuar.</p>

                    <div className="turmas-menu-acoes">
                        <button
                            type="button"
                            className="turmas-botao turmas-botao-principal"
                            onClick={() => {
                                setMensagem('')
                                setTela('criar')
                            }}
                        >
                            + Criar turmas
                        </button>

                        <button
                            type="button"
                            className="turmas-botao turmas-botao-secundario"
                            onClick={() => {
                                setMensagem('')
                                setTela('verificar')
                            }}
                        >
                            Verificar turma
                        </button>

                        <button
                            type="button"
                            className="turmas-botao turmas-botao-secundario"
                            onClick={() => {
                                setMensagem('')
                                setTela('inscrever')
                            }}
                        >
                            Cadastrar em turma/atividade
                        </button>
                    </div>
                </section>
            )}

            {tela === 'criar' && (
                <section className="turmas-card">
                    <div className="turmas-card-heading">
                        <h2>Criar nova turma</h2>
                        <p>Preencha os dados para cadastrar uma turma.</p>
                    </div>

                    <form onSubmit={cadastrarTurma}>
                        <div className="turmas-form-grid">
                            <div className="turmas-campo">
                                <label htmlFor="faixaEtaria">Faixa de idade</label>
                                <select
                                    id="faixaEtaria"
                                    name="faixaEtaria"
                                    value={formulario.faixaEtaria}
                                    onChange={atualizarDadosGerais}
                                    required
                                >
                                    <option value="">Selecione a faixa etária</option>
                                    {faixasEtarias.map((faixa) => (
                                        <option key={faixa} value={faixa}>
                                            {faixa}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="turmas-campo">
                                <label htmlFor="educadorId">
                                    Educador(a) responsável
                                </label>
                                <select
                                    id="educadorId"
                                    name="educadorId"
                                    value={formulario.educadorId}
                                    onChange={atualizarDadosGerais}
                                    required
                                >
                                    <option value="">Selecione o educador</option>
                                    {usuariosDisponiveis
                                        .filter((usuario) => usuario.perfil === 'Educadores')
                                        .map((usuario) => (
                                            <option key={usuario.id} value={usuario.id}>
                                                {usuario.nome}
                                            </option>
                                        ))}
                                </select>
                            </div>
                        </div>

                        <div className="turmas-atividades">
                            <div className="turmas-atividades-cabecalho">
                                <span>Atividades</span>
                                <span>Período</span>
                                <span>Vagas máximas</span>
                            </div>

                            {formulario.atividades.map((atividade) => (
                                <div
                                    className="turmas-atividade-linha"
                                    key={atividade.nome}
                                >
                                    <label
                                        className="turmas-atividade-nome"
                                        htmlFor={`periodo-${atividade.nome}`}
                                    >
                                        {atividade.nome} - {atividade.dia}
                                    </label>

                                    <select
                                        id={`periodo-${atividade.nome}`}
                                        aria-label={`Período de ${atividade.nome}`}
                                        value={atividade.periodo}
                                        onChange={(event) =>
                                            atualizarAtividade(
                                                atividade.nome,
                                                'periodo',
                                                event.target.value
                                            )
                                        }
                                    >
                                        <option value="">Selecione</option>
                                        {periodosDisponiveis.map((periodo) => (
                                            <option key={periodo} value={periodo}>
                                                {periodo}
                                            </option>
                                        ))}
                                    </select>

                                    <input
                                        type="number"
                                        aria-label={`Vagas máximas de ${atividade.nome}`}
                                        placeholder="Vagas"
                                        min="1"
                                        step="1"
                                        value={atividade.vagasMaximas}
                                        onChange={(event) =>
                                            atualizarAtividade(
                                                atividade.nome,
                                                'vagasMaximas',
                                                event.target.value
                                            )
                                        }
                                    />
                                </div>
                            ))}

                            <p className="turmas-ajuda">
                                Configure o período e as vagas apenas para as
                                atividades que farão parte desta turma.
                            </p>
                        </div>

                        {mensagem && (
                            <p className="turmas-mensagem" role="status">
                                {mensagem}
                            </p>
                        )}

                        <div className="turmas-form-acoes">
                            <button
                                type="button"
                                className="turmas-botao turmas-botao-secundario"
                                onClick={voltarInicio}
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                className="turmas-botao turmas-botao-principal"
                            >
                                Cadastrar turma
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {tela === 'verificar' && (
                <section className="turmas-card">
                    <div className="turmas-card-heading">
                        <h2>Turmas criadas</h2>
                        <p>Filtre as turmas por faixa de idade, educador e período.</p>
                    </div>

                    <div className="turmas-consulta-layout">
                        <aside className="turmas-consulta-filtros" aria-label="Filtros de turmas">
                            <h3><span aria-hidden="true">▽</span> Filtrar</h3>
                            <label className="turmas-campo">
                                Faixa de idade:
                                <select value={filtroFaixa} onChange={(event) => setFiltroFaixa(event.target.value)}>
                                    <option value="">Todas</option>
                                    {faixasEtarias.map((faixa) => <option key={faixa} value={faixa}>{faixa}</option>)}
                                </select>
                            </label>
                            <label className="turmas-campo">
                                Educador(a):
                                <select value={filtroEducador} onChange={(event) => setFiltroEducador(event.target.value)}>
                                    <option value="">Todos</option>
                                    {usuariosDisponiveis.map((usuario) => <option key={usuario.id} value={String(usuario.id)}>{usuario.nome}</option>)}
                                </select>
                            </label>
                            <label className="turmas-campo">
                                Período:
                                <select value={filtroPeriodo} onChange={(event) => setFiltroPeriodo(event.target.value)}>
                                    <option value="">Todos</option>
                                    {periodosDisponiveis.map((periodo) => <option key={periodo} value={periodo}>{periodo}</option>)}
                                </select>
                            </label>
                        </aside>

                        <div className="turmas-consulta-resultados">
                            <div className="turmas-tabela-wrapper">
                                <table className="turmas-tabela">
                                    <thead>
                                        <tr>
                                            <th scope="col">Faixa de idade</th>
                                            <th scope="col">Educador(a) responsável</th>
                                            <th scope="col">Período</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {turmasFiltradas.flatMap((turma) => {
                                            const educador = usuariosDisponiveis.find(
                                                (usuario) => String(usuario.id) === turma.educadorId
                                            )

                                            return turma.atividades
                                                .filter((atividade) => !filtroPeriodo || atividade.periodo === filtroPeriodo)
                                                .map((atividade) => (
                                                    <tr key={`${turma.id}-${atividade.nome}`}>
                                                        <td>{turma.faixaEtaria}</td>
                                                        <td>{educador?.nome ?? 'Educador não informado'}</td>
                                                        <td>{atividade.periodo}</td>
                                                    </tr>
                                                ))
                                        })}
                                        {turmasFiltradas.every((turma) =>
                                            !turma.atividades.some((atividade) =>
                                                !filtroPeriodo || atividade.periodo === filtroPeriodo
                                            )
                                        ) && (
                                            <tr>
                                                <td colSpan="3" className="turmas-tabela-vazia">Nenhuma turma encontrada.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="turmas-form-acoes">
                        <button
                            type="button"
                            className="turmas-botao turmas-botao-secundario"
                            onClick={voltarInicio}
                        >
                            Voltar
                        </button>
                    </div>
                </section>
            )}

            {tela === 'inscrever' && (
                <section className="turmas-card">
                    <div className="turmas-card-heading">
                        <h2>Cadastro de turma/atividades</h2>
                        <p>Encontre o aluno, selecione a turma e escolha as atividades com vagas disponíveis.</p>
                    </div>

                    <form className="turmas-inscricao" onSubmit={inscreverParticipante}>
                        <label className="turmas-campo">
                            Buscar aluno:
                            <input
                                type="text"
                                value={buscaAluno}
                                onChange={(event) => {
                                    setBuscaAluno(event.target.value)
                                    setAlunoInscricaoId('')
                                    setMensagem('')
                                }}
                                placeholder="Digite o nome do aluno..."
                                autoComplete="off"
                            />
                        </label>

                        <label className="turmas-campo">
                            Aluno cadastrado:
                            <select
                                value={alunoInscricaoId}
                                onChange={(event) => {
                                    setAlunoInscricaoId(event.target.value)
                                    setMensagem('')
                                }}
                                required
                            >
                                <option value="">Selecione um aluno</option>
                                {alunosFiltrados.map((aluno) => (
                                    <option key={aluno.id} value={aluno.id}>
                                        {aluno.nome}
                                    </option>
                                ))}
                                {alunosFiltrados.length === 0 && (
                                    <option value="" disabled>
                                        Nenhum aluno encontrado
                                    </option>
                                )}
                            </select>
                        </label>

                        <label className="turmas-campo">
                            Escolher turma:
                            <select
                                value={turmaInscricao}
                                onChange={(event) => {
                                    setTurmaInscricao(event.target.value)
                                    setAtividadesInscricao([])
                                    setMensagem('')
                                }}
                                required
                            >
                                <option value="">Selecione</option>
                                {turmas.map((turma) => (
                                    <option key={turma.id} value={turma.id}>
                                        {turma.faixaEtaria}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {turmaInscricaoAtual && (
                            <fieldset className="turmas-inscricao-atividades">
                                <legend>Escolher atividades</legend>
                                <span className="turmas-inscricao-vagas-titulo">Vagas restantes</span>
                                {turmaInscricaoAtual.atividades.length === 0 ? (
                                    <p className="turmas-mensagem">
                                        Esta turma ainda não possui atividades configuradas.
                                    </p>
                                ) : turmaInscricaoAtual.atividades.map((atividade) => {
                                    const vagas = Math.max(
                                        0,
                                        atividade.vagasMaximas - atividade.vagasOcupadas
                                    )

                                    return (
                                        <label
                                            className="turmas-inscricao-atividade"
                                            key={atividade.nome}
                                        >
                                            <input
                                                type="checkbox"
                                                name="atividadesInscricao"
                                                value={atividade.nome}
                                                checked={atividadesInscricao.includes(atividade.nome)}
                                                disabled={vagas === 0}
                                                onChange={(event) => {
                                                    setAtividadesInscricao((atuais) =>
                                                        event.target.checked
                                                            ? [...atuais, atividade.nome]
                                                            : atuais.filter(
                                                                  (nome) => nome !== atividade.nome
                                                              )
                                                    )
                                                    setMensagem('')
                                                }}
                                            />
                                            <span>{atividade.nome}</span>
                                            <span>{vagas}</span>
                                        </label>
                                    )
                                })}
                            </fieldset>
                        )}

                        {mensagem && <p className="turmas-mensagem" role="status">{mensagem}</p>}

                        <div className="turmas-form-acoes">
                            <button type="button" className="turmas-botao turmas-botao-secundario" onClick={voltarInicio}>
                                Voltar
                            </button>
                            <button type="submit" className="turmas-botao turmas-botao-principal">
                                Cadastrar em turma
                            </button>
                        </div>
                    </form>
                </section>
            )}
        </main>
    )
}

export default Turmas
