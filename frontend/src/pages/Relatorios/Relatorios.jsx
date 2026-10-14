
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Relatorios.css'

const alunosExemplo = [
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

const atividades = [
    'Judô',
    'Robótica',
    'Informática',
    'Atletismo',
    'Vôlei',
]

function Relatorios() {
    const navigate = useNavigate()

    const [tipo, setTipo] = useState('Todos')
    const [nome, setNome] = useState('')
    const [periodo, setPeriodo] = useState('Todos')
    const [genero, setGenero] = useState('Todos')
    const [escola, setEscola] = useState('')
    const [bairro, setBairro] = useState('')
    const [rendaMin, setRendaMin] = useState('')
    const [rendaMax, setRendaMax] = useState('')
    const [atividade, setAtividade] = useState('Todas')
    const [ordem, setOrdem] = useState('az')

    const resultados = alunosExemplo
        .filter((aluno) =>
            tipo === 'Todos' || aluno.tipo === tipo
        )
        .filter((aluno) =>
            aluno.nome.toLowerCase().includes(nome.toLowerCase())
        )
        .filter((aluno) =>
            periodo === 'Todos' || aluno.periodo === periodo
        )
        .filter((aluno) =>
            genero === 'Todos' || aluno.genero === genero
        )
        .filter((aluno) =>
            aluno.escola.toLowerCase().includes(escola.toLowerCase())
        )
        .filter((aluno) =>
            aluno.bairro.toLowerCase().includes(bairro.toLowerCase())
        )
        .filter((aluno) =>
            rendaMin === '' || aluno.renda >= Number(rendaMin)
        )
        .filter((aluno) =>
            rendaMax === '' || aluno.renda <= Number(rendaMax)
        )
        .filter((aluno) =>
            atividade === 'Todas' || aluno.atividade === atividade
        )
        .sort((a, b) => {
            const comparacao = a.nome.localeCompare(b.nome, 'pt-BR')
            return ordem === 'az' ? comparacao : -comparacao
        })

    function limparFiltros() {
        setTipo('Todos')
        setNome('')
        setPeriodo('Todos')
        setGenero('Todos')
        setEscola('')
        setBairro('')
        setRendaMin('')
        setRendaMax('')
        setAtividade('Todas')
        setOrdem('az')
    }

    return (
        <section className="relatorios-page">
            <header className="relatorios-heading">
                <div>
                    <h1>Relatórios</h1>
                    <p>
                        Consulte e organize as informações dos
                        participantes do SCFV.
                    </p>
                </div>
            </header>

            <div className="relatorios-categorias">
                {['Crianças', 'Adolescentes', 'Todos'].map((item) => (
                    <button
                        key={item}
                        type="button"
                        className={
                            tipo === item
                                ? 'relatorios-tab active'
                                : 'relatorios-tab'
                        }
                        onClick={() => setTipo(
                            item === 'Crianças' ? 'Criança' :
                            item === 'Adolescentes' ? 'Adolescente' :
                            'Todos'
                        )}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="relatorios-filtros">
                <h2>Filtros do relatório</h2>

                <div className="relatorios-grid">
                    <label className="relatorios-field">
                        <span>Buscar nome</span>
                        <input
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Nome do participante"
                        />
                    </label>

                    <label className="relatorios-field">
                        <span>Período</span>
                        <select
                            value={periodo}
                            onChange={(e) => setPeriodo(e.target.value)}
                        >
                            <option value="Todos">Todos</option>
                            <option value="Manhã">Manhã</option>
                            <option value="Tarde">Tarde</option>
                        </select>
                    </label>

                    <label className="relatorios-field">
                        <span>Gênero</span>
                        <select
                            value={genero}
                            onChange={(e) => setGenero(e.target.value)}
                        >
                            <option value="Todos">Todos</option>
                            <option value="Feminino">Feminino</option>
                            <option value="Masculino">Masculino</option>
                        </select>
                    </label>

                    <label className="relatorios-field">
                        <span>Escola</span>
                        <input
                            value={escola}
                            onChange={(e) => setEscola(e.target.value)}
                            placeholder="Nome da escola"
                        />
                    </label>

                    <label className="relatorios-field">
                        <span>Bairro</span>
                        <input
                            value={bairro}
                            onChange={(e) => setBairro(e.target.value)}
                            placeholder="Nome do bairro"
                        />
                    </label>

                    <label className="relatorios-field">
                        <span>Atividade</span>
                        <select
                            value={atividade}
                            onChange={(e) => setAtividade(e.target.value)}
                        >
                            <option value="Todas">Todas</option>
                            {atividades.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="relatorios-field">
                        <span>Renda mínima (R$)</span>
                        <input
                            type="number"
                            min="0"
                            value={rendaMin}
                            onChange={(e) => setRendaMin(e.target.value)}
                            placeholder="Ex.: 1000"
                        />
                    </label>

                    <label className="relatorios-field">
                        <span>Renda máxima (R$)</span>
                        <input
                            type="number"
                            min="0"
                            value={rendaMax}
                            onChange={(e) => setRendaMax(e.target.value)}
                            placeholder="Ex.: 2000"
                        />
                    </label>

                    <label className="relatorios-field">
                        <span>Ordenar por nome</span>
                        <select
                            value={ordem}
                            onChange={(e) => setOrdem(e.target.value)}
                        >
                            <option value="az">A a Z</option>
                            <option value="za">Z a A</option>
                        </select>
                    </label>
                </div>

                <div className="relatorios-filtro-acoes">
                    <button
                        type="button"
                        className="relatorios-button secondary"
                        onClick={limparFiltros}
                    >
                        Limpar filtros
                    </button>
                </div>
            </div>

            <div className="relatorios-resultados">
                <div className="relatorios-resultados-heading">
                    <div>
                        <h2>Resultado do relatório</h2>
                        <p>
                            {resultados.length}{' '}
                            {resultados.length === 1
                                ? 'participante encontrado'
                                : 'participantes encontrados'}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="relatorios-button primary"
                        onClick={() => window.print()}
                    >
                        Imprimir relatório
                    </button>
                </div>

                <div className="relatorios-table-wrapper">
                    <table className="relatorios-table">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Categoria</th>
                                <th>Gênero</th>
                                <th>Escola</th>
                                <th>Bairro</th>
                                <th>Renda familiar</th>
                                <th>Atividade</th>
                                <th>Período</th>
                            </tr>
                        </thead>

                        <tbody>
                            {resultados.map((aluno) => (
                                <tr key={aluno.id}>
                                    <td>{aluno.nome}</td>
                                    <td>{aluno.tipo}</td>
                                    <td>{aluno.genero}</td>
                                    <td>{aluno.escola}</td>
                                    <td>{aluno.bairro}</td>
                                    <td>
                                        {aluno.renda.toLocaleString('pt-BR', {
                                            style: 'currency',
                                            currency: 'BRL',
                                        })}
                                    </td>
                                    <td>{aluno.atividade}</td>
                                    <td>{aluno.periodo}</td>
                                </tr>
                            ))}

                            {resultados.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="relatorios-vazio">
                                        Nenhum participante encontrado
                                        com os filtros selecionados.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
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
