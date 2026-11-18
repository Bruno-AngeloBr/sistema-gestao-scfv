import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './Desligamento.css'

function Desligamento() {
    const navigate = useNavigate()

    const [etapa, setEtapa] = useState(1)
    const [busca, setBusca] = useState('')
    const [ordem, setOrdem] = useState('az')
    const [participanteId, setParticipanteId] = useState(null)
    const [motivo, setMotivo] = useState('')
    const [responsavelEscolhido, setResponsavelEscolhido] = useState('1')
    const [dataDesligamento, setDataDesligamento] = useState('')
    const [mostrarTermo, setMostrarTermo] = useState(false)
    const [participantes, setParticipantes] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')
    const [detalhesMatricula, setDetalhesMatricula] = useState(null)
    const [carregandoDetalhes, setCarregandoDetalhes] = useState(false)
    const [erroDetalhes, setErroDetalhes] = useState('')

    const participantesFiltrados = useMemo(() => {
        return participantes
            .filter((participante) =>
                participante.nome
                    .toLocaleLowerCase('pt-BR')
                    .includes(busca.toLocaleLowerCase('pt-BR'))
            )
            .sort((a, b) => {
                if (ordem === 'idAsc') {
                    return a.id - b.id
                }

                if (ordem === 'idDesc') {
                    return b.id - a.id
                }

                const comparacao = a.nome.localeCompare(b.nome, 'pt-BR')

                return ordem === 'az' ? comparacao : -comparacao
            })
    }, [participantes, busca, ordem])

    const participanteSelecionado = participantes.find(
        (participante) => participante.id === participanteId
    )

    const identificacao =
        detalhesMatricula?.identificacao ??
        detalhesMatricula?.Identificacao

    const responsavel1 = identificacao
        ? {
            nome:
                identificacao.nomeDoResponsavel1 ??
                identificacao.NomeDoResponsavel1,
            rg:
                identificacao.rgResponsavel1 ??
                identificacao.RGResponsavel1,
            cpf:
                identificacao.cpfResponsavel1 ??
                identificacao.CPFResponsavel1,
        }
        : null

    const responsavel2 = identificacao
        ? {
            nome:
                identificacao.nomeDoResponsavel2 ??
                identificacao.NomeDoResponsavel2,
            rg:
                identificacao.rgResponsavel2 ??
                identificacao.RGResponsavel2,
            cpf:
                identificacao.cpfResponsavel2 ??
                identificacao.CPFResponsavel2,
        }
        : null

    const responsavel =
        responsavelEscolhido === '1'
            ? responsavel1
            : responsavelEscolhido === '2'
                ? responsavel2
                : null

    function prosseguir() {
        if (!participanteSelecionado) {
            window.alert('Selecione uma criança ou adolescente.')
            return
        }

        setEtapa(2)
    }

    function voltarParaLista() {
        setEtapa(1)
        setMostrarTermo(false)
    }

    function emitirTermo(event) {
        event.preventDefault()

        if (!participanteSelecionado) {
            window.alert('Selecione um participante.')
            return
        }

        if (!motivo.trim() || !dataDesligamento || !responsavel) {
            window.alert('Preencha o motivo, o responsável e a data do desligamento.')
            return
        }

        setMostrarTermo(true)
    }

    function imprimirTermo() {
        window.print()
    }

    function formatarData(data) {
        if (!data) return ''

        const [ano, mes, dia] = data.split('-')
        return `${dia}/${mes}/${ano}`
    }

    async function confirmarDesligamento() {
        if (!participanteSelecionado || !motivo || !dataDesligamento || !responsavel) {
            alert('Verifique se todos os dados do desligamento foram preenchidos.')
            return
        }

        const confirmar = window.confirm(
            `Deseja realmente encerrar a matrícula de ${participanteSelecionado.nome}?`
        )

        if (!confirmar) return

        try {
            await requisicaoApi(
                `/api/Matriculas/${participanteId}/encerrar`,
                {
                    method: 'PUT',
                    body: JSON.stringify({
                        dataDesligamento,
                        motivoDesligamento: motivo
                    })
                }
            )

            alert('Matrícula encerrada com sucesso!')

            setMostrarTermo(false)
            setParticipanteId('')
            setMotivo('')
            setResponsavelEscolhido('')
            setDataDesligamento('')

            // Atualiza a lista de matrículas ativas
            const resposta = await requisicaoApi('/api/Matriculas?status=0')

            const lista = resposta.map((matricula) => ({
                id: matricula.matriculaId ?? matricula.MatriculaId,
                nome:
                    matricula.crianca?.nomeCompleto ??
                    matricula.Crianca?.NomeCompleto
            }))

            setParticipantes(lista)

        } catch (erro) {
            console.error('Erro ao encerrar matrícula:', erro)
            alert(erro.message || 'Não foi possível encerrar a matrícula.')
        }
    }

    useEffect(() => {
        async function carregarParticipantes() {
            try {
                setCarregando(true)
                setErro('')

                const resposta = await requisicaoApi('/api/Matriculas?status=0')

                const lista = resposta.map((matricula) => ({
                    id: matricula.matriculaId ?? matricula.MatriculaId,
                    nome:
                        matricula.crianca?.nomeCompleto ??
                        matricula.Crianca?.NomeCompleto
                }))

                setParticipantes(lista)
            } catch (erro) {
                console.error('Erro ao carregar participantes:', erro)
                setErro(erro.message || 'Não foi possível carregar os participantes.')
            } finally {
                setCarregando(false)
            }
        }

        carregarParticipantes()
    }, [])

    useEffect(() => {
        async function carregarDetalhesMatricula() {
            if (!participanteId) {
                setDetalhesMatricula(null)
                return
            }

            try {
                setCarregandoDetalhes(true)
                setErroDetalhes('')

                const resposta = await requisicaoApi(
                    `/api/Matriculas/${participanteId}`
                )

                setDetalhesMatricula(resposta)
            } catch (erro) {
                console.error('Erro ao carregar detalhes da matrícula:', erro)
                setErroDetalhes(
                    erro.message || 'Não foi possível carregar os dados da matrícula.'
                )
                setDetalhesMatricula(null)
            } finally {
                setCarregandoDetalhes(false)
            }
        }

        carregarDetalhesMatricula()
    }, [participanteId])

    return (
        <section className="desligamento-page">
            <header className="desligamento-heading">
                <h1>Desligamento</h1>
                <p>
                    {etapa === 1
                        ? 'Selecione a criança ou o adolescente para iniciar o desligamento.'
                        : 'Preencha os dados necessários para preparar o termo de desligamento.'}
                </p>
            </header>

            {etapa === 1 && (
                <>
                    <div className="desligamento-filtros">
                        <div className="desligamento-campo">
                            <label htmlFor="busca-desligamento">
                                Buscar nome
                            </label>

                            <input
                                id="busca-desligamento"
                                type="text"
                                placeholder="Digite o nome do participante..."
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                            />
                        </div>

                        <div className="desligamento-campo">
                            <label htmlFor="ordem-desligamento">Ordem</label>

                            <select
                                id="ordem-desligamento"
                                value={ordem}
                                onChange={(e) => setOrdem(e.target.value)}
                            >
                                <option value="az">Nome (A a Z)</option>
                                <option value="za">Nome (Z a A)</option>
                                <option value="idAsc">ID: menor para maior</option>
                                <option value="idDesc">ID: maior para menor</option>
                            </select>
                        </div>
                    </div>

                    <div className="desligamento-lista">
                        <h2>Participantes</h2>

                        {carregando ? (
                            <p className="desligamento-vazio">
                                Carregando participantes...
                            </p>
                        ) : erro ? (
                            <p className="desligamento-vazio">
                                {erro}
                            </p>
                        ) : participantesFiltrados.length === 0 ? (
                            <p className="desligamento-vazio">
                                Nenhum participante encontrado.
                            </p>
                        ) : (
                            <div className="desligamento-tabela-container">
                                <table className="desligamento-tabela">
                                    <thead>
                                        <tr>
                                            <th>Selecionar</th>
                                            <th>ID</th>
                                            <th>Nome</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {participantesFiltrados.map((participante) => (
                                            <tr key={participante.id}>
                                                <td>
                                                    <input
                                                        type="radio"
                                                        name="participante"
                                                        aria-label={`Selecionar ${participante.nome}`}
                                                        checked={participanteId === participante.id}
                                                        onChange={() => {
                                                            setParticipanteId(participante.id)
                                                        }}
                                                    />
                                                </td>
                                                <td>{participante.id}</td>
                                                <td>{participante.nome}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    <div className="desligamento-acoes">
                        <button
                            type="button"
                            className="desligamento-botao secundario"
                            onClick={() => navigate(-1)}
                        >
                            Voltar
                        </button>

                        <button
                            type="button"
                            className="desligamento-botao primario"
                            onClick={prosseguir}
                            disabled={!participanteSelecionado}
                        >
                            Prosseguir
                        </button>
                    </div>
                </>
            )}

            {etapa === 2 && participanteSelecionado && (
                <>
                    <form
                        className="desligamento-formulario"
                        onSubmit={emitirTermo}
                    >
                        <h2>Termo de desligamento</h2>

                        <div className="desligamento-resumo">
                            <span>Participante selecionado</span>
                            <strong>{participanteSelecionado.nome}</strong>
                        </div>

                        <div className="desligamento-campo">
                            <label htmlFor="motivo-desligamento">
                                Motivo do desligamento
                            </label>

                            <textarea
                                id="motivo-desligamento"
                                rows={4}
                                placeholder="Informe o motivo do desligamento..."
                                value={motivo}
                                onChange={(e) => setMotivo(e.target.value)}
                                required
                            />
                        </div>

                        <fieldset className="desligamento-responsaveis">
                            <legend>Responsável</legend>

                            <label className="desligamento-opcao">
                                <input
                                    type="radio"
                                    name="responsavel"
                                    value="1"
                                    checked={responsavelEscolhido === '1'}
                                    onChange={(e) => {
                                        setResponsavelEscolhido(e.target.value)
                                    }}
                                    disabled={!responsavel1?.nome}
                                />
                                Primeiro responsável
                                <span>
                                    {responsavel1?.nome || 'Não informado'}
                                </span>
                            </label>

                            <label className="desligamento-opcao">
                                <input
                                    type="radio"
                                    name="responsavel"
                                    value="2"
                                    checked={responsavelEscolhido === '2'}
                                    onChange={(e) => {
                                        setResponsavelEscolhido(e.target.value)
                                    }}
                                    disabled={!responsavel2?.nome}
                                />
                                Segundo responsável
                                <span>
                                    {responsavel2?.nome || 'Não informado'}
                                </span>
                            </label>
                        </fieldset>

                        <div className="desligamento-campo">
                            <label htmlFor="data-desligamento">
                                Data de desligamento
                            </label>

                            <input
                                id="data-desligamento"
                                type="date"
                                value={dataDesligamento}
                                onChange={(e) => setDataDesligamento(e.target.value)}
                                required
                            />
                        </div>

                        <div className="desligamento-acoes">
                            <button
                                type="button"
                                className="desligamento-botao secundario"
                                onClick={voltarParaLista}
                            >
                                Voltar
                            </button>

                            <button
                                type="submit"
                                className="desligamento-botao primario"
                            >
                                Emitir termo
                            </button>
                        </div>
                    </form>

                    {mostrarTermo && responsavel && (
                        <div className="desligamento-termo-area">
                            <div className="desligamento-termo-acoes">
                                <h2>Pré-visualização do termo</h2>
                                <button
                                    type="button"
                                    className="desligamento-botao primario"
                                    onClick={imprimirTermo}
                                >
                                    Imprimir termo
                                </button>
                                <button
                                    type="button"
                                    className="desligamento-botao primario"
                                    onClick={confirmarDesligamento}
                                >
                                    Confirmar desligamento
                                </button>
                            </div>

                            <article className="desligamento-documento">
                                <h1>TERMO DE DESLIGAMENTO</h1>

                                <p className="desligamento-documento-texto">
                                    Eu <strong>{responsavel.nome}</strong>,
                                    RG <strong>{responsavel.rg}</strong>,
                                    CPF <strong>{responsavel.cpf}</strong>,
                                    informo que meu(minha) filho(a) <strong>{participanteSelecionado.nome} </strong>
                                    foi desligado(a) do projeto por mim no dia{' '}
                                    <strong>{formatarData(dataDesligamento)}</strong>,
                                    pelo motivo de:
                                </p>

                                <p className="desligamento-motivo-documento">
                                    {motivo}
                                </p>

                                <p className="desligamento-cidade-data">
                                    Bauru, {formatarData(dataDesligamento)}.
                                </p>

                                <div className="desligamento-assinatura">
                                    <div />
                                    <p>
                                        Assinatura do Responsável
                                        <br />
                                        (Nome legível e por extenso)
                                    </p>
                                </div>
                            </article>
                        </div>
                    )}
                </>
            )}
        </section>
    )
}

export default Desligamento