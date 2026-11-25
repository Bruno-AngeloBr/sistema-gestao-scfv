
import { Fragment, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './Turmas.css'
import { alunosExemplo } from '../../data/alunos'

const faixasEtarias = [
    '3 a 6 anos',
    '6 a 9 anos',
    '10 a 12 anos',
    '13 a 15 anos',
]

const diasAtividades = {
    'Judô': 'Segunda',
    'Robótica': 'Terca',
    'Informática': 'Quarta',
    'Atletismo': 'Quinta',
    'Vôlei': 'Sexta'
}

const periodosDisponiveis = ['Manhã', 'Tarde']

const valoresDiasSemana = {
    Segunda: 0,
    Terca: 1,
    Quarta: 2,
    Quinta: 3,
    Sexta: 4,
    Sabado: 5,
    Domingo: 6
}

const nomesDiasSemana = {
    0: 'Segunda-feira',
    1: 'Terça-feira',
    2: 'Quarta-feira',
    3: 'Quinta-feira',
    4: 'Sexta-feira',
    5: 'Sábado',
    6: 'Domingo'
}

const nomesPeriodos = {
    0: 'Manhã',
    1: 'Tarde'
}

function Turmas() {
    const navigate = useNavigate()

    const [tela, setTela] = useState('inicio')
    const [turmas, setTurmas] = useState([])
    const [usuariosDisponiveis, setUsuariosDisponiveis] = useState([])
    const [carregando, setCarregando] = useState(false)
    const [mensagem, setMensagem] = useState('')
    const [filtroFaixa, setFiltroFaixa] = useState('')
    const [filtroEducador, setFiltroEducador] = useState('')
    const [filtroPeriodo, setFiltroPeriodo] = useState('')
    const [buscaAluno, setBuscaAluno] = useState('')
    const [alunoInscricaoId, setAlunoInscricaoId] = useState('')
    const [turmaInscricao, setTurmaInscricao] = useState('')
    const [atividadesInscricao, setAtividadesInscricao] = useState([])
    const [atividadesDisponiveis, setAtividadesDisponiveis] = useState([])
    const [alunosDisponiveis, setAlunosDisponiveis] = useState([])
    const [atividadesTurmaInscricao, setAtividadesTurmaInscricao] = useState([])
    const [turmaExpandidaId, setTurmaExpandidaId] = useState(null)
    const [alunosDaTurma, setAlunosDaTurma] = useState([])
    const [carregandoAlunosTurma, setCarregandoAlunosTurma] = useState(false)
    const [alunoEditandoId, setAlunoEditandoId] = useState(null)
    const [atividadesDaTurma, setAtividadesDaTurma] = useState([])
    const [atividadesSelecionadas, setAtividadesSelecionadas] = useState([])
    const [seletorAlunoAberto, setSeletorAlunoAberto] = useState(false)

    const [formulario, setFormulario] = useState({
        nome: '',
        faixaEtaria: '',
        educadorId: '',
        atividades: []
    })

    async function carregarDados() {
        try {
            setCarregando(true)

            const [turmasApi, educadoresApi, atividadesApi] = await Promise.all([
                requisicaoApi('/api/Turmas'),
                requisicaoApi('/api/Usuarios/educadores'),
                requisicaoApi('/api/Atividades')
            ])

            setTurmas(turmasApi.map(turma => ({
                id: turma.turmaId ?? turma.TurmaId,
                nome: turma.nome ?? turma.Nome,
                idadeMinima: turma.idadeMinima ?? turma.IdadeMinima,
                idadeMaxima: turma.idadeMaxima ?? turma.IdadeMaxima,
                faixaEtaria: `${turma.idadeMinima ?? turma.IdadeMinima} a ${turma.idadeMaxima ?? turma.IdadeMaxima} anos`,
                educadorId: String(turma.educadorId ?? turma.EducadorId ?? ''),
                nomeEducador: turma.nomeEducador ?? turma.NomeEducador,
                atividades: []
            })))

            setUsuariosDisponiveis(educadoresApi.map(usuario => ({
                id: usuario.id ?? usuario.Id,
                nome: usuario.nome ?? usuario.Nome
            })))

            setAtividadesDisponiveis(atividadesApi.map(atividade => ({
                id: atividade.atividadeId ?? atividade.AtividadeId,
                nome: atividade.nome ?? atividade.Nome,
                dia: diasAtividades[atividade.nome ?? atividade.Nome] ?? ''
            })))

        } catch (erro) {
            setMensagem(erro.message)
        } finally {
            setCarregando(false)
        }
    }

    useEffect(() => {
        carregarDados()
        carregarAlunosSemTurma()
    }, [])

    const turmaInscricaoAtual = turmas.find(
        (turma) => String(turma.id) === turmaInscricao
    )

    const alunosFiltrados = alunosDisponiveis.filter((aluno) =>
        aluno.nome.toLocaleLowerCase('pt-BR').includes(
            buscaAluno.trim().toLocaleLowerCase('pt-BR')
        )
    )

    const alunoInscricao = alunosDisponiveis.find(
        aluno => String(aluno.id) === alunoInscricaoId
    )

    const turmasFiltradas = turmas.filter(turma => (
        (!filtroFaixa || turma.faixaEtaria === filtroFaixa) &&
        (!filtroEducador || turma.educadorId === filtroEducador)
    ))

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

    async function cadastrarTurma(event) {
        event.preventDefault()
        setMensagem('')

        if (!formulario.nome.trim()) {
            setMensagem('Informe o nome da turma.')
            return
        }

        if (!formulario.faixaEtaria || !formulario.educadorId) {
            setMensagem('Selecione a faixa etária e o educador responsável.')
            return
        }

        const [idadeMinima, idadeMaxima] = formulario.faixaEtaria
            .match(/\d+/g)
            .map(Number)

        const novaTurma = {
            nome: formulario.nome.trim(),
            idadeMinima,
            idadeMaxima,
            educadorId: Number(formulario.educadorId)
        }

        try {
            const respostaTurma = await requisicaoApi('/api/Turmas', {
                method: 'POST',
                body: JSON.stringify(novaTurma)
            })

            const turmaId = respostaTurma.turmaId ?? respostaTurma.TurmaId

            const atividadesSelecionadas = formulario.atividades.filter(
                atividade => atividade.periodo !== ''
            )

            for (const atividade of atividadesSelecionadas) {
                await requisicaoApi(`/api/Turmas/${turmaId}/atividades`, {
                    method: 'POST',
                    body: JSON.stringify({
                        atividadeId: atividade.id,
                        diaSemana: valoresDiasSemana[atividade.dia],
                        periodo: atividade.periodo === 'Manhã' ? 0 : 1
                    })
                })
            }

            setFormulario({
                nome: '',
                faixaEtaria: '',
                educadorId: '',
                atividades: atividadesDisponiveis.map(atividade => ({
                    ...atividade,
                    periodo: ''
                }))
            })

            await carregarDados()

            setMensagem(
                atividadesSelecionadas.length > 0
                    ? 'Turma e atividades cadastradas com sucesso!'
                    : 'Turma cadastrada com sucesso!'
            )

        } catch (erro) {
            setMensagem(erro.message)
            await carregarDados()
        }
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

    async function inscreverParticipante(event) {
        event.preventDefault()
        setMensagem('')

        if (!alunoInscricao || !turmaInscricaoAtual) {
            setMensagem('Selecione um aluno e uma turma.')
            return
        }

        if (atividadesInscricao.length === 0) {
            setMensagem('Selecione pelo menos uma atividade.')
            return
        }

        const dados = {
            turmaId: Number(turmaInscricao),
            turmaAtividadeIds: atividadesInscricao
        }

        try {
            await requisicaoApi(
                `/api/Matriculas/${alunoInscricao.id}/atribuir-turma`,
                {
                    method: 'POST',
                    body: JSON.stringify(dados)
                }
            )

            setMensagem(
                `Aluno ${alunoInscricao.nome} inscrito na turma com sucesso!`
            )

            setBuscaAluno('')
            setAlunoInscricaoId('')
            setTurmaInscricao('')
            setAtividadesInscricao([])
            setAtividadesTurmaInscricao([])

            await carregarAlunosSemTurma()

        } catch (erro) {
            setMensagem(erro.message)
        }
    }
    
    // Exclusão de turma
    async function excluirTurma(turma) {
        const confirmar = window.confirm(
            `Deseja realmente excluir a turma "${turma.nome}"?`
        )

        if (!confirmar) return

        setMensagem('')

        try {
            await requisicaoApi(`/api/Turmas/${turma.id}`, {
                method: 'DELETE'
            })

            await carregarDados()

            setMensagem('Turma excluída com sucesso!')

        } catch (erro) {
            setMensagem(erro.message)
        }
    }

    async function carregarAlunosSemTurma() {
        try {
            const dados = await requisicaoApi('/api/Matriculas/sem-turma')

            setAlunosDisponiveis(dados.map(aluno => ({
                id: aluno.matriculaId ?? aluno.MatriculaId,
                nome: aluno.nomeCompleto ?? aluno.NomeCompleto
            })))
        } catch (erro) {
            setMensagem(erro.message)
        }
    }

    async function carregarAtividadesTurma(turmaId) {
        try {
            const dados = await requisicaoApi(
                `/api/Turmas/${turmaId}/atividades`
            )

            setAtividadesTurmaInscricao(dados.map(atividade => ({
                id: atividade.turmaAtividadeId ?? atividade.TurmaAtividadeId,
                nome: atividade.nomeAtividade ?? atividade.NomeAtividade,
                diaSemana: atividade.diaSemana ?? atividade.DiaSemana,
                periodo: atividade.periodo ?? atividade.Periodo
            })))
        } catch (erro) {
            setMensagem(erro.message)
            setAtividadesTurmaInscricao([])
        }
    }

    async function visualizarAlunosTurma(turmaId) {
        // Fecha a consulta se clicar novamente na mesma turma
        if (String(turmaExpandidaId) === String(turmaId)) {
            setTurmaExpandidaId(null)
            setAlunosDaTurma([])
            return
        }

        try {
            setCarregandoAlunosTurma(true)
            setTurmaExpandidaId(turmaId)
            setAlunosDaTurma([])

            const dados = await requisicaoApi(
                `/api/Turmas/${turmaId}/matriculas`
            )

            setAlunosDaTurma(dados.map(aluno => ({
                id: aluno.matriculaId ?? aluno.MatriculaId,
                nome: aluno.nomeCompleto ?? aluno.NomeCompleto,
                atividades: (aluno.atividades ?? aluno.Atividades ?? []).map(atividade => ({
                    id: atividade.turmaAtividadeId ?? atividade.TurmaAtividadeId,
                    nome: atividade.nomeAtividade ?? atividade.NomeAtividade,
                    diaSemana: atividade.diaSemana ?? atividade.DiaSemana,
                    periodo: atividade.periodo ?? atividade.Periodo,
                    ativa: atividade.ativa ?? atividade.Ativa ?? false
                }))
            })))
        } catch (erro) {
            setMensagem(erro.message)
            setTurmaExpandidaId(null)
        } finally {
            setCarregandoAlunosTurma(false)
        }
    }

    async function gerenciarAtividades(aluno, turmaId) {
        if (alunoEditandoId === aluno.id) {
            setAlunoEditandoId(null);
            setAtividadesDaTurma([]);
            setAtividadesSelecionadas([]);
            return;
        }

        try {
            setAlunoEditandoId(aluno.id);
            setAtividadesDaTurma([]);

            const dados = await requisicaoApi(
                `/api/Turmas/${turmaId}/atividades`
            );

            setAtividadesDaTurma(dados.map(atividade => ({
                id: atividade.turmaAtividadeId ?? atividade.TurmaAtividadeId,
                atividadeId: atividade.atividadeId ?? atividade.AtividadeId,
                nome: atividade.nomeAtividade ?? atividade.NomeAtividade,
                diaSemana: atividade.diaSemana ?? atividade.DiaSemana,
                periodo: atividade.periodo ?? atividade.Periodo
            })));

            setAtividadesSelecionadas(
                aluno.atividades
                    .filter(atividade => atividade.ativa)
                    .map(atividade => Number(atividade.id))
            );

        } catch (erro) {
            console.error("Erro ao carregar atividades:", erro);
            setMensagem(erro.message);
        }
    }

    async function salvarAtividades(aluno, turmaId) {
        try {
            const atividadesAtuais = aluno.atividades;

            // Identifica quais atividades estão atualmente ativas.
            const atividadesAtivas = atividadesAtuais
                .filter(atividade => atividade.ativa)
                .map(atividade => Number(atividade.id));

            // Identifica quais atividades foram selecionadas.
            const selecionadas = atividadesSelecionadas.map(Number);

            const requisicoes = [];

            // Desativa as atividades que estavam ativas, mas foram desmarcadas.
            atividadesAtivas
                .filter(id => !selecionadas.includes(id))
                .forEach(id => {
                    requisicoes.push(
                        requisicaoApi(
                            `/api/Matriculas/${aluno.id}/atividades/${id}`,
                            { method: 'DELETE' }
                        )
                    );
                });

            // Inscreve ou reativa as atividades que foram marcadas.
            selecionadas
                .filter(id => !atividadesAtivas.includes(id))
                .forEach(id => {
                    requisicoes.push(
                        requisicaoApi(
                            `/api/Matriculas/${aluno.id}/atividades`,
                            {
                                method: 'POST',
                                body: JSON.stringify({
                                    turmaAtividadeId: id
                                })
                            }
                        )
                    );
                });

            // Executa as operações necessárias.
            await Promise.all(requisicoes);

            // Atualiza a lista de alunos na tela.
            const dadosAtualizados = await requisicaoApi(
                `/api/Turmas/${turmaId}/matriculas`
            );

            setAlunosDaTurma(dadosAtualizados.map(item => ({
                id: item.matriculaId ?? item.MatriculaId,
                nome: item.nomeCompleto ?? item.NomeCompleto,
                atividades: (item.atividades ?? item.Atividades ?? []).map(atividade => ({
                    id: atividade.turmaAtividadeId ?? atividade.TurmaAtividadeId,
                    atividadeId: atividade.atividadeId ?? atividade.AtividadeId,
                    nome: atividade.nomeAtividade ?? atividade.NomeAtividade,
                    diaSemana: atividade.diaSemana ?? atividade.DiaSemana,
                    periodo: atividade.periodo ?? atividade.Periodo,
                    ativa: atividade.ativa ?? atividade.Ativa ?? false
                }))
            })));

            setAlunoEditandoId(null);
            setAtividadesDaTurma([]);
            setAtividadesSelecionadas([]);
            setMensagem('Atividades atualizadas com sucesso!');

        } catch (erro) {
            console.error('Erro ao salvar atividades:', erro);
            setMensagem(erro.message);
        }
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

                                setFormulario({
                                    nome: '',
                                    faixaEtaria: '',
                                    educadorId: '',
                                    atividades: atividadesDisponiveis.map(atividade => ({
                                        ...atividade,
                                        periodo: ''
                                    }))
                                })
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
                        <div className="turmas-campo">
                            <label htmlFor="nome">Nome da turma</label>

                            <input
                                type="text"
                                id="nome"
                                name="nome"
                                value={formulario.nome}
                                onChange={atualizarDadosGerais}
                                placeholder="Ex.: Turma A"
                                required
                            />
                        </div>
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
                                    {usuariosDisponiveis.map((usuario) => (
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
                                {/* <span>Vagas máximas</span> */}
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

                                    {/* <input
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
                                    /> */}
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
                <section className="turmas-card turmas-card-verificar">
                    <div className="turmas-card-heading">
                        <h2>Turmas criadas</h2>
                        <p>Filtre as turmas por faixa de idade, educador e período.</p>
                    </div>

                    {mensagem && (
                        <div className={`turmas-mensagem ${
                            mensagem.includes('sucesso') ? 'sucesso' : 'erro'
                        }`}>
                            {mensagem}
                        </div>
                    )}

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
                                            <th>Nome da turma</th>
                                            <th scope="col">Faixa de idade</th>
                                            <th scope="col">Educador(a) responsável</th>
                                            <th scope="col">Ações</th>
                                            {/* <th scope="col">Período</th> */}
                                        </tr>
                                    </thead>    
                                    <tbody>
                                        {turmasFiltradas.map(turma => (
                                            <Fragment key={turma.id}>
                                                <tr>
                                                    <td>{turma.nome}</td>
                                                    <td>{turma.faixaEtaria}</td>
                                                    <td>{turma.nomeEducador || 'Educador não informado'}</td>

                                                    <td>
                                                        <div className="turmas-acoes">
                                                            <button
                                                                type="button"
                                                                className="turmas-botao turmas-botao-secundario"
                                                                onClick={() => visualizarAlunosTurma(turma.id)}
                                                            >
                                                                {String(turmaExpandidaId) === String(turma.id)
                                                                    ? 'Fechar'
                                                                    : 'Ver alunos'}
                                                            </button>

                                                            <button
                                                                type="button"
                                                                className="turmas-botao turmas-botao-secundario"
                                                                onClick={() => excluirTurma(turma)}
                                                            >
                                                                Excluir
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>

                                                {String(turmaExpandidaId) === String(turma.id) && (
                                                    <tr>
                                                        <td colSpan="4">
                                                            <div className="turmas-alunos-expandidos">
                                                                <h3>Alunos da turma: {turma.nome}</h3>

                                                                {carregandoAlunosTurma ? (
                                                                    <p>Carregando alunos...</p>
                                                                ) : alunosDaTurma.length === 0 ? (
                                                                    <p>Esta turma ainda não possui alunos inscritos.</p>
                                                                ) : (
                                                                    alunosDaTurma.map(aluno => (
                                                                        <div
                                                                            className="turmas-aluno-item"
                                                                            key={aluno.id}
                                                                        >
                                                                            <strong>{aluno.nome}</strong>
                                                                                {/* Lista de atividades */}
                                                                                {aluno.atividades.filter(atividade => atividade.ativa).length === 0 ? (
                                                                                    <p>Aluno sem atividades inscritas.</p>
                                                                                ) : (
                                                                                    <ul>
                                                                                        {aluno.atividades   
                                                                                            .filter(atividade => atividade.ativa)
                                                                                            .map(atividade => (
                                                                                                <li key={atividade.id}>
                                                                                                    <strong>{atividade.nome}</strong>
                                                                                                    <div>
                                                                                                        <span>
                                                                                                            {atividade.diaSemana} - {atividade.periodo}
                                                                                                        </span>
                                                                                                    </div>
                                                                                                </li>
                                                                                            ))}
                                                                                    </ul>
                                                                                )}

                                                                                {/* Botão abaixo das atividades */}
                                                                                <button
                                                                                    type="button"
                                                                                    className="turmas-botao turmas-botao-secundario"
                                                                                    onClick={() => gerenciarAtividades(aluno, turma.id)}
                                                                                >
                                                                                    {alunoEditandoId === aluno.id
                                                                                        ? 'Fechar gerenciamento'
                                                                                        : 'Gerenciar atividades'}
                                                                                </button>

                                                                                {/* Área de gerenciamento */}
                                                                                {alunoEditandoId === aluno.id && (
                                                                                    <div className="turmas-editar-atividades">
                                                                                        <h4>Gerenciar atividades de: {aluno.nome}</h4>

                                                                                        {atividadesDaTurma.length === 0 ? (
                                                                                            <p>Nenhuma atividade disponível nesta turma.</p>
                                                                                        ) : (
                                                                                            <div className="turmas-lista-edicao">
                                                                                                {atividadesDaTurma.map(atividade => (
                                                                                                    <label key={atividade.id}>
                                                                                                        <input
                                                                                                            type="checkbox"
                                                                                                            checked={atividadesSelecionadas.includes(
                                                                                                                Number(atividade.id)
                                                                                                            )}
                                                                                                            onChange={e => {
                                                                                                                const id = Number(atividade.id);

                                                                                                                setAtividadesSelecionadas(atual =>
                                                                                                                    e.target.checked
                                                                                                                        ? [...atual, id]
                                                                                                                        : atual.filter(item => item !== id)
                                                                                                                );
                                                                                                            }}
                                                                                                        />

                                                                                                        {atividade.nome}
                                                                                                    </label>
                                                                                                ))}
                                                                                            </div>
                                                                                        )}

                                                                                        <button
                                                                                            type="button"
                                                                                            className="turmas-botao turmas-botao-primario"
                                                                                            onClick={() => salvarAtividades(aluno, turmaExpandidaId)}
                                                                                        >
                                                                                            Salvar alterações
                                                                                        </button>
                                                                                    </div>
                                                                                )}
                                                                                <br />
                                                                                <br />
                                                                                <hr></hr>
                                                                        </div>
                                                                    ))
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </Fragment>
                                        ))}
                                        {turmasFiltradas.length === 0 && (
                                            <tr>
                                                <td colSpan="4" className="turmas-tabela-vazia">
                                                    {carregando
                                                        ? 'Carregando turmas...'
                                                        : 'Nenhuma turma encontrada.'}
                                                </td>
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
                            <div className="seletor-participante">
                                <button
                                    type="button"
                                    className="seletor-participante-botao"
                                    onClick={() => setSeletorAlunoAberto(!seletorAlunoAberto)}
                                >
                                    <span>
                                        {alunosFiltrados.find(
                                            (aluno) => String(aluno.id) === String(alunoInscricaoId)
                                        )?.nome || 'Selecione um aluno'}
                                    </span>

                                    <span>{seletorAlunoAberto ? '▲' : '▼'}</span>
                                </button>

                                {seletorAlunoAberto && (
                                    <div className="seletor-participante-lista">
                                        {alunosFiltrados.map((aluno) => (
                                            <button
                                                type="button"
                                                key={aluno.id}
                                                className={`seletor-participante-opcao ${
                                                    String(alunoInscricaoId) === String(aluno.id)
                                                        ? 'selecionado'
                                                        : ''
                                                }`}
                                                onClick={() => {
                                                    setAlunoInscricaoId(String(aluno.id))
                                                    setSeletorAlunoAberto(false)
                                                    setMensagem('')
                                                }}
                                            >
                                                <span className="participante-nome">
                                                    {aluno.nome}
                                                </span>

                                                <span className="participante-detalhes">
                                                    ID: {aluno.id}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </label>

                        <label className="turmas-campo">
                            Escolher turma:
                            <select
                                value={turmaInscricao}
                                onChange={async (event) => {
                                    const turmaId = event.target.value

                                    setTurmaInscricao(turmaId)
                                    setAtividadesInscricao([])
                                    setAtividadesTurmaInscricao([])
                                    setMensagem('')

                                    if (turmaId) {
                                        await carregarAtividadesTurma(turmaId)
                                    }
                                }}
                                required
                            >
                                <option value="">Selecione</option>

                                {turmas.map((turma) => (
                                    <option key={turma.id} value={turma.id}>
                                        {turma.nome} - {turma.faixaEtaria}
                                    </option>
                                ))}
                            </select>
                            {/* Seleção de atividades */}
                            {turmaInscricao && (
                                <fieldset className="turmas-inscricao-atividades">
                                    <legend>Escolher atividades</legend>

                                    {atividadesTurmaInscricao.length === 0 ? (
                                        <p className="turmas-mensagem">
                                            Esta turma ainda não possui atividades configuradas.
                                        </p>
                                    ) : (
                                        atividadesTurmaInscricao.map(atividade => (
                                            <label
                                                className="turmas-inscricao-atividade"
                                                key={atividade.id}
                                            >
                                                <input
                                                    type="checkbox"
                                                    name="atividadesInscricao"
                                                    value={atividade.id}
                                                    checked={atividadesInscricao.includes(atividade.id)}
                                                    onChange={(event) => {
                                                        setAtividadesInscricao(atuais =>
                                                            event.target.checked
                                                                ? [...atuais, atividade.id]
                                                                : atuais.filter(id => id !== atividade.id)
                                                        )
                                                        setMensagem('')
                                                    }}
                                                />

                                                <span>{atividade.nome}</span>

                                                <span>
                                                    {nomesDiasSemana[atividade.diaSemana]} -{' '}
                                                    {nomesPeriodos[atividade.periodo]}
                                                </span>
                                            </label>
                                        ))
                                    )}
                                </fieldset>
                            )}
                        </label>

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
