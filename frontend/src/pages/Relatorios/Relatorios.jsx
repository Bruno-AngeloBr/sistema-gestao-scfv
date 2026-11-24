
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './Relatorios.css'

const abreviacoesAtividades = {
    'Judô': 'Judô',
    'Robótica': 'Robótica',
    'Informatica': 'Informática',
    'Informática': 'Informática',
    'Atletismo': 'Atletismo',
    'Vôlei': 'Vôlei',
}

function formatarPeriodo(periodo) {
    if (periodo === 0) return 'Manhã'
    if (periodo === 1) return 'Tarde'
    return 'Não informado'
}

function calcularIdade(dataNascimento) {
    if (!dataNascimento) return null

    const nascimento = new Date(dataNascimento)
    if (Number.isNaN(nascimento.getTime())) return null

    const hoje = new Date()
    let idade = hoje.getFullYear() - nascimento.getFullYear()

    const aindaNaoFezAniversario =
        hoje.getMonth() < nascimento.getMonth() ||
        (hoje.getMonth() === nascimento.getMonth() &&
            hoje.getDate() < nascimento.getDate())

    if (aindaNaoFezAniversario) idade--

    return idade
}

function formatarMoeda(valor) {
    return Number(valor ?? 0).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })
}

function Relatorios() {
    const navigate = useNavigate()

    const [matriculas, setMatriculas] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')

    const [tipo, setTipo] = useState('Todos')
    const [periodo, setPeriodo] = useState('')
    const [genero, setGenero] = useState('')
    const [escola, setEscola] = useState('')
    const [bairro, setBairro] = useState('')
    const [rendaMin, setRendaMin] = useState('')
    const [rendaMax, setRendaMax] = useState('')
    const [atividade, setAtividade] = useState('')

    useEffect(() => {
        async function carregarMatriculas() {
            try {
                setCarregando(true)
                setErro('')

                const resposta = await requisicaoApi('/api/Matriculas')

                setMatriculas(Array.isArray(resposta) ? resposta : [])
            } catch (error) {
                console.error('Erro ao carregar relatório:', error)
                setErro(error.message || 'Não foi possível carregar os participantes.')
            } finally {
                setCarregando(false)
            }
        }

        carregarMatriculas()
    }, [])

    const participantes = useMemo(() => {
        return matriculas.map((matricula) => {
            const idade = calcularIdade(matricula.crianca?.dataNascimento)

            const atividadesAtivas = (matricula.atividades ?? [])
                .filter((item) => item.nome)

            const primeiroPeriodo = atividadesAtivas.length > 0
                ? formatarPeriodo(atividadesAtivas[0].periodo)
                : 'Não informado'

            return {
                id: matricula.matriculaId,
                nome: matricula.crianca?.nomeCompleto ?? 'Nome não informado',
                idade,
                genero: matricula.crianca?.sexo ?? '',
                escola: matricula.condicoesVidaRotina?.nomeEscola ?? '',
                bairro: matricula.identificacao?.bairro ?? '',
                renda: Number(matricula.identificacao?.rendaFamiliar ?? 0),
                atividades: atividadesAtivas.map((item) => item.nome),
                periodo: primeiroPeriodo,
            }
        })
    }, [matriculas])

    const escolas = useMemo(() =>
        [...new Set(participantes.map((item) => item.escola).filter(Boolean))].sort(),
        [participantes]
    )

    const bairros = useMemo(() =>
        [...new Set(participantes.map((item) => item.bairro).filter(Boolean))].sort(),
        [participantes]
    )

    const atividadesDisponiveis = useMemo(() =>
        [...new Set(participantes.flatMap((item) => item.atividades))].sort(),
        [participantes]
    )

    const resultados = participantes.filter((participante) => {
        const correspondeCategoria =
            tipo === 'Todos' ||
            (tipo === 'Criança' && participante.idade !== null && participante.idade < 12) ||
            (tipo === 'Adolescente' && participante.idade !== null && participante.idade >= 12)

        return (
            correspondeCategoria &&
            (!periodo || participante.periodo === periodo) &&
            (!genero || participante.genero.toLowerCase() === genero.toLowerCase()) &&
            (!escola || participante.escola === escola) &&
            (!bairro || participante.bairro === bairro) &&
            (rendaMin === '' || participante.renda >= Number(rendaMin)) &&
            (rendaMax === '' || participante.renda <= Number(rendaMax)) &&
            (!atividade || participante.atividades.includes(atividade))
        )
    })

    function limparFiltros() {
        setPeriodo('')
        setGenero('')
        setEscola('')
        setBairro('')
        setRendaMin('')
        setRendaMax('')
        setAtividade('')
    }

    function abreviarAtividades(lista) {
        if (!lista.length) return 'Sem atividades'

        return lista.map((nome) =>
            abreviacoesAtividades[nome] ?? nome
        ).join(' / ')
    }

    const tituloCategoria = tipo === 'Todos'
        ? 'Todos os participantes'
        : tipo === 'Criança'
            ? 'Crianças'
            : 'Adolescentes'

    return (
        <section className="relatorios-page">
            <header className="relatorios-heading">
                <div>
                    <h1>Relatórios</h1>
                    <p>Consulte os participantes por categoria e aplique filtros.</p>
                </div>

                <div className="relatorios-categorias" aria-label="Categoria do relatório">
                    {[
                        { label: 'Todos', value: 'Todos' },
                        { label: 'Crianças', value: 'Criança' },
                        { label: 'Adolescentes', value: 'Adolescente' },
                    ].map((categoria) => (
                        <button
                            key={categoria.value}
                            type="button"
                            className={`relatorios-tab ${tipo === categoria.value ? 'active' : ''}`}
                            aria-pressed={tipo === categoria.value}
                            onClick={() => setTipo(categoria.value)}
                        >
                            {categoria.label}
                        </button>
                    ))}
                </div>
            </header>

            <div className="relatorios-layout">
                <aside className="relatorios-filtros" aria-label="Filtros do relatório">
                    <h2><span aria-hidden="true">▽</span> Filtrar</h2>

                    <label className="relatorios-field">
                        <span>Período</span>
                        <select value={periodo} onChange={(event) => setPeriodo(event.target.value)}>
                            <option value="">Todos</option>
                            <option value="Manhã">Manhã</option>
                            <option value="Tarde">Tarde</option>
                        </select>
                    </label>

                    <label className="relatorios-field">
                        <span>Gênero</span>
                        <select value={genero} onChange={(event) => setGenero(event.target.value)}>
                            <option value="">Todos</option>
                            <option value="feminino">Feminino</option>
                            <option value="masculino">Masculino</option>
                        </select>
                    </label>

                    <label className="relatorios-field">
                        <span>Escola</span>
                        <select value={escola} onChange={(event) => setEscola(event.target.value)}>
                            <option value="">Todas</option>
                            {escolas.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </label>

                    <label className="relatorios-field">
                        <span>Bairro</span>
                        <select value={bairro} onChange={(event) => setBairro(event.target.value)}>
                            <option value="">Todos</option>
                            {bairros.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </label>

                    <fieldset className="relatorios-renda">
                        <legend>Renda familiar:</legend>
                        <label>
                            <span>de</span>
                            <input
                                type="number"
                                min="0"
                                aria-label="Renda mínima"
                                value={rendaMin}
                                onChange={(event) => setRendaMin(event.target.value)}
                            />
                        </label>
                        <label>
                            <span>a</span>
                            <input
                                type="number"
                                min="0"
                                aria-label="Renda máxima"
                                value={rendaMax}
                                onChange={(event) => setRendaMax(event.target.value)}
                            />
                        </label>
                    </fieldset>

                    <label className="relatorios-field">
                        <span>Atividades</span>
                        <select value={atividade} onChange={(event) => setAtividade(event.target.value)}>
                            <option value="">Todas</option>
                            {atividadesDisponiveis.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </label>

                    <button
                        type="button"
                        className="relatorios-limpar"
                        onClick={limparFiltros}
                    >
                        Limpar filtros
                    </button>
                </aside>

                <div className="relatorios-resultados">
                    <div className="relatorios-resultados-heading">
                        <h2>Relatório {tituloCategoria}</h2>

                        <div className="relatorios-acoes">
                            <span>{resultados.length} participantes</span>
                            <button
                                type="button"
                                className="relatorios-button primary"
                                onClick={() => window.print()}
                                disabled={carregando || resultados.length === 0}
                            >
                                Imprimir relatório
                            </button>
                        </div>
                    </div>

                    {carregando ? (
                        <p>Carregando participantes...</p>
                    ) : erro ? (
                        <p role="alert">{erro}</p>
                    ) : (
                        <div className="relatorios-table-wrapper">
                            <table className="relatorios-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Nome</th>
                                        <th scope="col">Idade</th>
                                        <th scope="col">Gênero</th>
                                        <th scope="col">Escola</th>
                                        <th scope="col">Bairro</th>
                                        <th scope="col">Renda familiar</th>
                                        <th scope="col">Atividades</th>
                                        <th scope="col">Período</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {resultados.map((participante) => (
                                        <tr key={participante.id}>
                                            <td>{participante.nome}</td>
                                            <td>{participante.idade ?? 'Não informado'}</td>
                                            <td>{participante.genero || 'Não informado'}</td>
                                            <td>{participante.escola || 'Não informado'}</td>
                                            <td>{participante.bairro || 'Não informado'}</td>
                                            <td>{formatarMoeda(participante.renda)}</td>
                                            <td>{abreviarAtividades(participante.atividades)}</td>
                                            <td>{participante.periodo}</td>
                                        </tr>
                                    ))}

                                    {resultados.length === 0 && (
                                        <tr>
                                            <td colSpan="8" className="relatorios-vazio">
                                                Nenhum participante corresponde aos filtros selecionados.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            <div className="relatorios-voltar">
                <button
                    type="button"
                    className="relatorios-button secondary"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>
            </div>
        </section>
    )
}

export default Relatorios
