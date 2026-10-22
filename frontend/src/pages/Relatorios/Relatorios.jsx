import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Relatorios.css'

const participantesExemplo = [
    {
        id: 1,
        nome: 'Ana Oliveira',
        tipo: 'Criança',
        genero: 'Feminino',
        escola: 'Escola Municipal Central',
        bairro: 'Centro',
        renda: 1200,
        atividade: 'Robótica',
        periodo: 'Manhã',
    },
    {
        id: 2,
        nome: 'Carlos Santos',
        tipo: 'Adolescente',
        genero: 'Masculino',
        escola: 'Escola Estadual Norte',
        bairro: 'Vila Nova',
        renda: 1800,
        atividade: 'Judô',
        periodo: 'Tarde',
    },
    {
        id: 3,
        nome: 'Maria Souza',
        tipo: 'Criança',
        genero: 'Feminino',
        escola: 'Escola Municipal Central',
        bairro: 'Centro',
        renda: 900,
        atividade: 'Informática',
        periodo: 'Manhã',
    },
    {
        id: 4,
        nome: 'Pedro Costa',
        tipo: 'Adolescente',
        genero: 'Masculino',
        escola: 'Escola Estadual Sul',
        bairro: 'Jardim América',
        renda: 2200,
        atividade: 'Vôlei',
        periodo: 'Tarde',
    },
    {
        id: 5,
        nome: 'Julia Ferreira',
        tipo: 'Criança',
        genero: 'Feminino',
        escola: 'Escola Municipal Central',
        bairro: 'Vila Nova',
        renda: 1500,
        atividade: 'Atletismo',
        periodo: 'Manhã',
    },
]

const atividades = ['Judô', 'Robótica', 'Informática', 'Atletismo', 'Vôlei']

function Relatorios() {
    const navigate = useNavigate()
    const [tipo, setTipo] = useState('Criança')
    const [periodo, setPeriodo] = useState('')
    const [genero, setGenero] = useState('')
    const [escola, setEscola] = useState('')
    const [bairro, setBairro] = useState('')
    const [rendaMin, setRendaMin] = useState('')
    const [rendaMax, setRendaMax] = useState('')
    const [atividade, setAtividade] = useState('')

    const escolas = [...new Set(participantesExemplo.map((item) => item.escola))]
    const bairros = [...new Set(participantesExemplo.map((item) => item.bairro))]

    const resultados = participantesExemplo.filter((participante) =>
        participante.tipo === tipo &&
        (!periodo || participante.periodo === periodo) &&
        (!genero || participante.genero === genero) &&
        (!escola || participante.escola === escola) &&
        (!bairro || participante.bairro === bairro) &&
        (rendaMin === '' || participante.renda >= Number(rendaMin)) &&
        (rendaMax === '' || participante.renda <= Number(rendaMax)) &&
        (!atividade || participante.atividade === atividade)
    )

    function limparFiltros() {
        setPeriodo('')
        setGenero('')
        setEscola('')
        setBairro('')
        setRendaMin('')
        setRendaMax('')
        setAtividade('')
    }

    return (
        <section className="relatorios-page">
            <header className="relatorios-heading">
                <div>
                    <h1>Relatórios</h1>
                    <p>Consulte os participantes por categoria e aplique filtros.</p>
                </div>
                <div className="relatorios-categorias" aria-label="Categoria do relatório">
                    {[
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
                            <option value="Feminino">Feminino</option>
                            <option value="Masculino">Masculino</option>
                        </select>
                    </label>

                    <label className="relatorios-field">
                        <span>Escola</span>
                        <select value={escola} onChange={(event) => setEscola(event.target.value)}>
                            <option value="">Todas</option>
                            {escolas.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </label>

                    <label className="relatorios-field">
                        <span>Bairro</span>
                        <select value={bairro} onChange={(event) => setBairro(event.target.value)}>
                            <option value="">Todos</option>
                            {bairros.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </label>

                    <fieldset className="relatorios-renda">
                        <legend>Renda:</legend>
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
                            {atividades.map((item) => <option key={item} value={item}>{item}</option>)}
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
                        <h2>Relatório {tipo === 'Criança' ? 'Crianças' : 'Adolescentes'}</h2>
                        <div className="relatorios-acoes">
                            <span>{resultados.length} participantes</span>
                            <button
                                type="button"
                                className="relatorios-button primary"
                                onClick={() => window.print()}
                            >
                                Imprimir relatório
                            </button>
                        </div>
                    </div>

                    <div className="relatorios-table-wrapper">
                        <table className="relatorios-table">
                            <thead>
                                <tr>
                                    <th scope="col">Nome</th>
                                    <th scope="col">Período</th>
                                    <th scope="col">Atividades</th>
                                </tr>
                            </thead>
                            <tbody>
                                {resultados.map((participante) => (
                                    <tr key={participante.id}>
                                        <td>{participante.nome}</td>
                                        <td>{participante.periodo}</td>
                                        <td>{participante.atividade}</td>
                                    </tr>
                                ))}
                                {resultados.length === 0 && (
                                    <tr>
                                        <td colSpan="3" className="relatorios-vazio">
                                            Nenhum participante corresponde aos filtros selecionados.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="relatorios-voltar">
                <button type="button" className="relatorios-button secondary" onClick={() => navigate(-1)}>
                    Voltar
                </button>
            </div>
        </section>
    )
}

export default Relatorios
