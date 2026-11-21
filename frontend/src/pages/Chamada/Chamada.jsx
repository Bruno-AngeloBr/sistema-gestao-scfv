import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './Chamada.css'

function Chamada() {
    const navigate = useNavigate()
    const [data, setData] = useState('')
    const [chamadas, setChamadas] = useState({})
    const [atividadesDisponiveis, setAtividadesDisponiveis] = useState([])
    const [atividadeSelecionadaId, setAtividadeSelecionadaId] = useState('')
    const [carregandoAtividades, setCarregandoAtividades] = useState(true)
    const [erroAtividades, setErroAtividades] = useState('')
    const [alunosFiltrados, setAlunosFiltrados] = useState([])
    const [carregandoAlunos, setCarregandoAlunos] = useState(false)
    const [erroAlunos, setErroAlunos] = useState('')

    const [mesAtual, setMesAtual] = useState(
        () => new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    )

    const [datasComChamada, setDatasComChamada] = useState([])
    const [carregandoDatas, setCarregandoDatas] = useState(false)

    const atividadeSelecionada = atividadesDisponiveis.find(
        item => String(item.turmaAtividadeId) === atividadeSelecionadaId
    )

    const atividade = atividadeSelecionada?.nomeAtividade ?? ''

    const chaveChamada = `${data}|${atividadeSelecionadaId}`
    const presencas = chamadas[chaveChamada] ||
        Object.fromEntries(
            alunosFiltrados.map(aluno => [aluno.id, true])
        )

    function alterarPresenca(id, presente) {
        const aluno = alunosFiltrados.find(item => item.id === id)
        if (!aluno || !aluno.inscricaoAtiva) return

        setChamadas(anteriores => ({
            ...anteriores,
            [chaveChamada]: {
                ...(
                    anteriores[chaveChamada] ||
                    Object.fromEntries(
                        alunosFiltrados.map(aluno => [aluno.id, true])
                    )
                ),
                [id]: presente
            }
        }))
    }

    const presentes = alunosFiltrados.filter(
        (aluno) => presencas[aluno.id] === true
    ).length
    const ausentes = alunosFiltrados.filter(
        (aluno) => presencas[aluno.id] === false
    ).length
    const pendentes = alunosFiltrados.length - presentes - ausentes

    async function registrarChamada() {
        if (!data) {
            window.alert('Selecione a data da chamada.')
            return
        }

        if (alunosFiltrados.length === 0) {
            window.alert('Não há alunos para registrar nesta atividade.')
            return
        }

        if (pendentes > 0) {
            window.alert(
                `Ainda faltam ${pendentes} aluno(s) para marcar.`
            )
            return
        }

        try {
            let chamadaId

            // 1. Verificar se já existe uma chamada
            try {
                const existente = await requisicaoApi(
                    `/api/Chamadas/buscar?turmaAtividadeId=${atividadeSelecionadaId}&data=${data}`
                )

                chamadaId = existente.chamadaId ?? existente.ChamadaId

                console.log('Chamada existente:', chamadaId)

            } catch (erro) {
                // Se não encontrar, criar uma nova
                if (
                    erro.message.includes('não encontrada') ||
                    erro.message.includes('não encontrado') ||
                    erro.message.includes('404')
                ) {
                    const resposta = await requisicaoApi('/api/Chamadas', {
                        method: 'POST',
                        body: JSON.stringify({
                            turmaAtividadeId: Number(atividadeSelecionadaId),
                            data: data
                        })
                    })

                    chamadaId = resposta.chamadaId ?? resposta.ChamadaId

                    console.log('Nova chamada criada:', chamadaId)
                } else {
                    throw erro
                }
            }

            // 2. Buscar frequências da chamada
            const detalhes = await requisicaoApi(
                `/api/Chamadas/${chamadaId}`
            )

            console.log('Detalhes da chamada:', detalhes)

            // 3. Montar frequências com as presenças selecionadas
            const frequenciasAtualizadas = detalhes.frequencias
                .filter(frequencia => frequencia.inscricaoAtiva)
                .map(frequencia => ({
                    frequenciaId: frequencia.frequenciaId,
                    presente: presencas[frequencia.matriculaId]
                }))

            // 4. Atualizar frequências
            const respostaAtualizacao = await requisicaoApi(
                `/api/Chamadas/${chamadaId}/frequencias`,
                {
                    method: 'PUT',
                    body: JSON.stringify({
                        frequencias: frequenciasAtualizadas
                    })
                }
            )

            console.log('Frequências atualizadas:', respostaAtualizacao)

            window.alert(
                'Chamada registrada/atualizada com sucesso!'
            )

        } catch (erro) {
            console.error('Erro ao registrar chamada:', erro)
            window.alert(erro.message || 'Erro ao registrar chamada.')
        }
    }

    function mudarMes(direcao) {
        setMesAtual(anterior =>
            new Date(
                anterior.getFullYear(),
                anterior.getMonth() + direcao,
                1
            )
        )
    }

    function formatarDataLocal(ano, mes, dia) {
        const mesFormatado = String(mes + 1).padStart(2, '0')
        const diaFormatado = String(dia).padStart(2, '0')

        return `${ano}-${mesFormatado}-${diaFormatado}`
    }

    async function selecionarData(novaData) {
        if (!atividadeSelecionada) return

        setData(novaData)
        setErroAlunos('')
        setAlunosFiltrados([])
        setCarregandoAlunos(true)

        const novaChave = `${novaData}|${atividadeSelecionadaId}`

        try {
            // Verifica se o dia já possui uma chamada
            const possuiChamada = datasComChamada.includes(novaData)

            if (possuiChamada) {
                // Busca o ID da chamada
                const existente = await requisicaoApi(
                    `/api/Chamadas/buscar?turmaAtividadeId=${atividadeSelecionadaId}&data=${novaData}`
                )

                const chamadaId = existente.chamadaId ?? existente.ChamadaId

                // Busca os detalhes e as frequências históricas
                const detalhes = await requisicaoApi(
                    `/api/Chamadas/${chamadaId}`
                )

                const frequencias = detalhes.frequencias ?? detalhes.Frequencias ?? []

                const alunosHistoricos = frequencias.map(f => ({
                    id: f.matriculaId ?? f.MatriculaId,
                    nome: f.nomeCompleto ?? f.NomeCompleto,
                    frequenciaId: f.frequenciaId ?? f.FrequenciaId,
                    inscricaoAtiva: f.inscricaoAtiva ?? f.InscricaoAtiva ?? false
                }))

                // Restaura as presenças exatamente como foram salvas
                const presencasSalvas = Object.fromEntries(
                    frequencias.map(f => [
                        f.matriculaId ?? f.MatriculaId,
                        f.presente ?? f.Presente
                    ])
                )

                setAlunosFiltrados(alunosHistoricos)

                setChamadas(anteriores => ({
                    ...anteriores,
                    [novaChave]: presencasSalvas
                }))

                console.log('Chamada histórica carregada:', detalhes)

            } else {
                // Dia sem chamada: carregar somente alunos com inscrição ativa
                const matriculas = await requisicaoApi(
                    `/api/Turmas/${atividadeSelecionada.turmaId}/matriculas`
                )

                const alunosAtivos = matriculas
                    .filter(aluno => {
                        const atividades = aluno.atividades ?? aluno.Atividades ?? []

                        return atividades.some(atividade => {
                            const id =
                                atividade.turmaAtividadeId ??
                                atividade.TurmaAtividadeId

                            const ativa =
                                atividade.ativa ??
                                atividade.Ativa ??
                                false

                            return (
                                String(id) === atividadeSelecionadaId &&
                                ativa
                            )
                        })
                    })
                    .map(aluno => ({
                        id: aluno.matriculaId ?? aluno.MatriculaId,
                        nome: aluno.nomeCompleto ?? aluno.NomeCompleto,
                        inscricaoAtiva: true
                    }))

                setAlunosFiltrados(alunosAtivos)

                // Todos começam como presentes
                const presencasIniciais = Object.fromEntries(
                    alunosAtivos.map(aluno => [aluno.id, true])
                )

                setChamadas(anteriores => ({
                    ...anteriores,
                    [novaChave]: presencasIniciais
                }))

                console.log('Alunos carregados para nova chamada:', alunosAtivos)
            }

        } catch (erro) {
            console.error('Erro ao selecionar data:', erro)
            setErroAlunos(erro.message || 'Erro ao carregar a chamada.')
            setAlunosFiltrados([])
        } finally {
            setCarregandoAlunos(false)
        }
    }

    const ano = mesAtual.getFullYear()
    const mes = mesAtual.getMonth()

    const nomeMes = mesAtual.toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric'
    })

    const primeiroDia = new Date(ano, mes, 1)
    const quantidadeDias = new Date(ano, mes + 1, 0).getDate()

    // Ajusta a posição para a semana começar na segunda-feira
    const espacosVazios = (primeiroDia.getDay() + 6) % 7

    const diasCalendario = [
        ...Array(espacosVazios).fill(null),
        ...Array.from({ length: quantidadeDias }, (_, indice) => indice + 1)
    ]

    useEffect(() => {
        async function carregarAtividades() {
            try {
                setCarregandoAtividades(true)
                setErroAtividades('')

                const turmas = await requisicaoApi('/api/Turmas')

                const atividadesPorTurma = await Promise.all(
                    turmas.map(async (turma) => {
                        const turmaId = turma.turmaId ?? turma.TurmaId ?? turma.id ?? turma.Id

                        const atividades = await requisicaoApi(
                            `/api/Turmas/${turmaId}/atividades`
                        )

                        return atividades.map((item) => ({
                            turmaAtividadeId: item.turmaAtividadeId ?? item.TurmaAtividadeId,
                            nomeAtividade: item.nomeAtividade ?? item.NomeAtividade,
                            turmaId,
                            nomeTurma: turma.nome ?? turma.Nome
                        }))
                    })
                )

                const todasAtividades = atividadesPorTurma.flat()

                setAtividadesDisponiveis(todasAtividades)

                if (todasAtividades.length > 0) {
                    setAtividadeSelecionadaId(
                        String(todasAtividades[0].turmaAtividadeId)
                    )
                }
            } catch (erro) {
                console.error('Erro ao carregar atividades:', erro)
                setErroAtividades(erro.message)
            } finally {
                setCarregandoAtividades(false)
            }
        }

        carregarAtividades()
    }, [])

    useEffect(() => {
        async function carregarAlunos() {
            if (!atividadeSelecionada) {
                setAlunosFiltrados([])
                return
            }

            try {
                setCarregandoAlunos(true)
                setErroAlunos('')

                const matriculas = await requisicaoApi(
                    `/api/Turmas/${atividadeSelecionada.turmaId}/matriculas`
                )

                const alunos = matriculas
                    .filter(aluno => {
                        const atividades = aluno.atividades ?? aluno.Atividades ?? []

                        return atividades.some(atividade => {
                            const id =
                                atividade.turmaAtividadeId ??
                                atividade.TurmaAtividadeId

                            const ativa =
                                atividade.ativa ??
                                atividade.Ativa ??
                                false

                            return (
                                String(id) === atividadeSelecionadaId &&
                                ativa
                            )
                        })
                    })
                    .map(aluno => ({
                        id: aluno.matriculaId ?? aluno.MatriculaId,
                        nome: aluno.nomeCompleto ?? aluno.NomeCompleto
                    }))

                setAlunosFiltrados(alunos)

            } catch (erro) {
                console.error('Erro ao carregar alunos:', erro)
                setErroAlunos(erro.message)
                setAlunosFiltrados([])
            } finally {
                setCarregandoAlunos(false)
            }
        }

        carregarAlunos()
    }, [atividadeSelecionadaId, atividadeSelecionada])

    useEffect(() => {
        async function carregarDatas() {
            if (!atividadeSelecionadaId) {
                setDatasComChamada([])
                return
            }

            try {
                setCarregandoDatas(true)

                const resposta = await requisicaoApi(
                    `/api/Chamadas/atividade/${atividadeSelecionadaId}/datas`
                )

                setDatasComChamada(
                    resposta.map(item => String(item).slice(0, 10))
                )
            } catch (erro) {
                console.error('Erro ao carregar datas das chamadas:', erro)
                setDatasComChamada([])
            } finally {
                setCarregandoDatas(false)
            }
        }

        carregarDatas()
    }, [atividadeSelecionadaId])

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
                            value={atividadeSelecionadaId}
                            onChange={(event) =>
                                setAtividadeSelecionadaId(event.target.value)
                            }
                            disabled={carregandoAtividades || atividadesDisponiveis.length === 0}
                        >
                            {carregandoAtividades && (
                                <option value="">Carregando atividades...</option>
                            )}

                            {!carregandoAtividades && atividadesDisponiveis.length === 0 && (
                                <option value="">Nenhuma atividade disponível</option>
                            )}

                            {atividadesDisponiveis.map((item) => (
                                <option
                                    key={item.turmaAtividadeId}
                                    value={String(item.turmaAtividadeId)}
                                >
                                    {item.nomeAtividade} — {item.nomeTurma}
                                </option>
                            ))}
                        </select>

                        {erroAtividades && (
                            <p className="erro">{erroAtividades}</p>
                        )}
                    </label>
                    <div className="chamada-field">
                        <span>Data da chamada</span>

                        <div className="calendario-chamada">
                            <div className="calendario-cabecalho">
                                <button
                                    type="button"
                                    onClick={() => mudarMes(-1)}
                                >
                                    ‹
                                </button>

                                <strong>{nomeMes}</strong>

                                <button
                                    type="button"
                                    onClick={() => mudarMes(1)}
                                >
                                    ›
                                </button>
                            </div>

                            <div className="calendario-dias-semana">
                                {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(dia => (
                                    <span key={dia}>{dia}</span>
                                ))}
                            </div>

                            <div className="calendario-grade">
                                {diasCalendario.map((dia, indice) => {
                                    if (dia === null) {
                                        return <span key={`vazio-${indice}`} />
                                    }

                                    const dataDia = formatarDataLocal(ano, mes, dia)
                                    const possuiChamada = datasComChamada.includes(dataDia)
                                    const selecionado = data === dataDia

                                    return (
                                        <button
                                            key={dataDia}
                                            type="button"
                                            className={[
                                                'calendario-dia',
                                                possuiChamada ? 'com-chamada' : 'sem-chamada',
                                                selecionado ? 'selecionado' : ''
                                            ].join(' ')}
                                            onClick={() => selecionarData(dataDia)}
                                            disabled={carregandoDatas}
                                        >
                                            {dia}
                                        </button>
                                    )
                                })}
                            </div>

                            <div className="calendario-legenda">
                                <span><i className="legenda-verde" /> Com chamada</span>
                                <span><i className="legenda-branca" /> Sem chamada</span>
                                <span><i className="legenda-azul" /> Selecionado</span>
                            </div>

                            {carregandoDatas && (
                                <p>Carregando datas...</p>
                            )}
                        </div>
                    </div>
                </aside>

                <div className="chamada-conteudo">
                    <div className="chamada-lista-heading">
                        <div>
                            <h2>Lista de participantes</h2>
                            <p>
                                {atividadeSelecionada?.nomeTurma} — {atividade}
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
                                    <th scope="col">Inscrição na atividade</th>
                                    <th scope="col">Presente?</th>
                                    <th scope="col">SIM</th>
                                    <th scope="col">NÃO</th>
                                </tr>
                            </thead>
                            <tbody>
                                {alunosFiltrados.map((aluno) => (
                                    <tr key={aluno.id}>
                                        <td>{aluno.nome}</td>

                                        <td>
                                            <span
                                                className={`inscricao-indicador ${
                                                    aluno.inscricaoAtiva ? 'ativa' : 'inativa'
                                                }`}
                                            >
                                                {aluno.inscricaoAtiva ? 'Ativa' : 'Inativa'}
                                            </span>
                                        </td>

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
                                                checked={presencas[aluno.id] === true}
                                                disabled={!aluno.inscricaoAtiva}
                                                onChange={() => alterarPresenca(aluno.id, true)}
                                                aria-label={`${aluno.nome}: presente`}
                                            />
                                        </td>

                                        <td className="chamada-marcacao">
                                            <input
                                                type="radio"
                                                name={`presenca-${chaveChamada}-${aluno.id}`}
                                                checked={presencas[aluno.id] === false}
                                                disabled={!aluno.inscricaoAtiva}
                                                onChange={() => alterarPresenca(aluno.id, false)}
                                                aria-label={`${aluno.nome}: ausente`}
                                            />
                                        </td>
                                    </tr>
                                ))}

                                {!carregandoAlunos && !erroAlunos && alunosFiltrados.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="chamada-vazia">
                                            Nenhum aluno inscrito nesta atividade.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                            {carregandoAlunos && (
                                <tr>
                                    <td colSpan="4" className="chamada-vazia">
                                        Carregando alunos...
                                    </td>
                                </tr>
                            )}

                            {erroAlunos && (
                                <tr>
                                    <td colSpan="4" className="chamada-vazia">
                                        Erro ao carregar alunos: {erroAlunos}
                                    </td>
                                </tr>
                            )}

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
                            onClick={() => navigate('/relatorio-frequencia')}
                        >
                            Verificar frequências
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
