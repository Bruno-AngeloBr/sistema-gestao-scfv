
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Turmas.css'

const faixasEtarias = [
    '6 a 9 anos',
    '10 a 12 anos',
    '13 a 15 anos',
    '16 a 17 anos',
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
    const [busca, setBusca] = useState('')
    const [turmaSelecionada, setTurmaSelecionada] = useState('')
    const [atividadeConsulta, setAtividadeConsulta] = useState('')

    const [formulario, setFormulario] = useState({
        faixaEtaria: '',
        educadorId: '',
        atividades: configuracaoInicial,
    })

    const turmaAtual = turmas.find(
        (turma) => String(turma.id) === turmaSelecionada
    )

    const educadorAtual = usuariosDisponiveis.find(
        (usuario) => String(usuario.id) === turmaAtual?.educadorId
    )

    const turmasFiltradas = turmas.filter((turma) => {
        const educador = usuariosDisponiveis.find(
            (usuario) => String(usuario.id) === turma.educadorId
        )

        const texto = [
            turma.faixaEtaria,
            educador?.nome ?? '',
            ...turma.atividades.map((atividade) => atividade.nome),
        ].join(' ')

        return texto.toLowerCase().includes(busca.toLowerCase())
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
        setBusca('')
        setTurmaSelecionada('')
        setAtividadeConsulta('')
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
                        <h2>Verificar turma</h2>
                        <p>Consulte as turmas, atividades e vagas disponíveis.</p>
                    </div>

                    <div className="turmas-campo turmas-busca">
                        <label htmlFor="buscaTurma">Buscar turma</label>
                        <input
                            id="buscaTurma"
                            type="search"
                            placeholder="Faixa etária, educador ou atividade"
                            value={busca}
                            onChange={(event) => setBusca(event.target.value)}
                        />
                    </div>

                    <div className="turmas-campo">
                        <label htmlFor="selecionarTurma">Escolher turma</label>
                        <select
                            id="selecionarTurma"
                            value={turmaSelecionada}
                            onChange={(event) => {
                                setTurmaSelecionada(event.target.value)
                                setAtividadeConsulta('')
                            }}
                        >
                            <option value="">Selecione uma turma</option>
                            {turmasFiltradas.map((turma) => (
                                <option key={turma.id} value={turma.id}>
                                    {turma.faixaEtaria} — Turma {turma.id}
                                </option>
                            ))}
                        </select>
                    </div>

                    {turmasFiltradas.length === 0 && (
                        <p className="turmas-vazio">
                            Nenhuma turma encontrada para essa busca.
                        </p>
                    )}

                    {turmaAtual && (
                        <div className="turmas-detalhes">
                            <h3>Informações da turma</h3>

                            <p>
                                <strong>Faixa de idade:</strong>{' '}
                                {turmaAtual.faixaEtaria}
                            </p>
                            <p>
                                <strong>Educador responsável:</strong>{' '}
                                {educadorAtual?.nome ?? 'Usuário não encontrado'}
                            </p>

                            <div className="turmas-campo">
                                <label htmlFor="atividadeConsulta">
                                    Escolher atividade
                                </label>
                                <select
                                    id="atividadeConsulta"
                                    value={atividadeConsulta}
                                    onChange={(event) =>
                                        setAtividadeConsulta(event.target.value)
                                    }
                                >
                                    <option value="">Todas as atividades</option>
                                    {turmaAtual.atividades.map((atividade) => (
                                        <option
                                            key={atividade.nome}
                                            value={atividade.nome}
                                        >
                                            {atividade.nome} - {atividade.dia}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="turmas-lista-vagas">
                                {turmaAtual.atividades
                                    .filter((atividade) =>
                                        !atividadeConsulta ||
                                        atividade.nome === atividadeConsulta
                                    )
                                    .map((atividade) => (
                                        <div
                                            className="turmas-vaga-item"
                                            key={atividade.nome}
                                        >
                                            <div>
                                                <strong>
                                                    {atividade.nome} - {atividade.dia}
                                                </strong>
                                                <p>
                                                    Período: {atividade.periodo}
                                                </p>
                                            </div>

                                            <div className="turmas-vagas">
                                                <span>Vagas restantes</span>
                                                <strong>
                                                    {Math.max(
                                                        0,
                                                        atividade.vagasMaximas -
                                                            atividade.vagasOcupadas
                                                    )}
                                                </strong>
                                                <small>
                                                    de {atividade.vagasMaximas}
                                                </small>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    )}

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
        </main>
    )
}

export default Turmas
