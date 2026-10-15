import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Desligamento.css'

const participantesExemplo = [
    {
        id: 1,
        nome: 'Ana Oliveira',
        nascimento: '15/03/2012',
        responsavel1: 'Mariana Oliveira',
        rgResponsavel1: '12.345.678-9',
        cpfResponsavel1: '123.456.789-00',
        responsavel2: 'Roberto Oliveira',
        rgResponsavel2: '98.765.432-1',
        cpfResponsavel2: '987.654.321-00',
    },
    {
        id: 2,
        nome: 'Carlos Santos',
        nascimento: '22/08/2011',
        responsavel1: 'Paula Santos',
        rgResponsavel1: '23.456.789-0',
        cpfResponsavel1: '234.567.890-11',
        responsavel2: 'Marcos Santos',
        rgResponsavel2: '87.654.321-0',
        cpfResponsavel2: '876.543.210-99',
    },
    {
        id: 3,
        nome: 'Maria Souza',
        nascimento: '10/01/2013',
        responsavel1: 'Fernanda Souza',
        rgResponsavel1: '34.567.890-1',
        cpfResponsavel1: '345.678.901-22',
        responsavel2: 'Ricardo Souza',
        rgResponsavel2: '76.543.210-9',
        cpfResponsavel2: '765.432.109-88',
    },
    {
        id: 4,
        nome: 'Pedro Costa',
        nascimento: '05/11/2012',
        responsavel1: 'Patrícia Costa',
        rgResponsavel1: '45.678.901-2',
        cpfResponsavel1: '456.789.012-33',
        responsavel2: 'André Costa',
        rgResponsavel2: '65.432.109-8',
        cpfResponsavel2: '654.321.098-77',
    },
    {
        id: 5,
        nome: 'Julia Ferreira',
        nascimento: '17/06/2011',
        responsavel1: 'Cláudia Ferreira',
        rgResponsavel1: '56.789.012-3',
        cpfResponsavel1: '567.890.123-44',
        responsavel2: 'Paulo Ferreira',
        rgResponsavel2: '54.321.098-7',
        cpfResponsavel2: '543.210.987-66',
    },
]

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

    const participantesFiltrados = useMemo(() => {
        return participantesExemplo
            .filter((participante) =>
                participante.nome
                    .toLocaleLowerCase('pt-BR')
                    .includes(busca.toLocaleLowerCase('pt-BR'))
            )
            .sort((a, b) => {
                const comparacao = a.nome.localeCompare(b.nome, 'pt-BR')
                return ordem === 'az' ? comparacao : -comparacao
            })
    }, [busca, ordem])

    const participanteSelecionado = participantesExemplo.find(
        (participante) => participante.id === participanteId
    )

    const responsavel = participanteSelecionado
        ? responsavelEscolhido === '1'
            ? {
                  nome: participanteSelecionado.responsavel1,
                  rg: participanteSelecionado.rgResponsavel1,
                  cpf: participanteSelecionado.cpfResponsavel1,
              }
            : {
                  nome: participanteSelecionado.responsavel2,
                  rg: participanteSelecionado.rgResponsavel2,
                  cpf: participanteSelecionado.cpfResponsavel2,
              }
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
                            </select>
                        </div>
                    </div>

                    <div className="desligamento-lista">
                        <h2>Participantes</h2>

                        {participantesFiltrados.length === 0 ? (
                            <p className="desligamento-vazio">
                                Nenhum participante encontrado.
                            </p>
                        ) : (
                            <div className="desligamento-tabela-container">
                                <table className="desligamento-tabela">
                                    <thead>
                                        <tr>
                                            <th>Selecionar</th>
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
                                />
                                Primeiro responsável
                                <span>
                                    {participanteSelecionado.responsavel1}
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
                                />
                                Segundo responsável
                                <span>
                                    {participanteSelecionado.responsavel2}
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
                            </div>

                            <article className="desligamento-documento">
                                <h1>TERMO DE DESLIGAMENTO</h1>

                                <p className="desligamento-documento-texto">
                                    Eu <strong>{responsavel.nome}</strong>,
                                    RG <strong>{responsavel.rg}</strong>,
                                    CPF <strong>{responsavel.cpf}</strong>,
                                    informo que meu(minha) filho(a) <strong>{participanteSelecionado.nome}</strong>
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