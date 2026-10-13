
import { useNavigate } from 'react-router-dom'
import './Alunos.css'

function Alunos() {
    const navigate = useNavigate()

    return (
        <section className="alunos-page">
            <h1 className="alunos-title">
                Lista de Crianças/Adolescentes
            </h1>

            <div className="alunos-filters">
                <label className="alunos-field">
                    <span>Ordem</span>
                    <select defaultValue="nome">
                        <option value="nome">Nome</option>
                    </select>
                </label>

                <label className="alunos-field">
                    <span>Filtrar</span>
                    <input
                        type="text"
                        placeholder="Filtrar alunos..."
                    />
                </label>

                <label className="alunos-field">
                    <span>Buscar nome</span>
                    <input
                        type="text"
                        placeholder="Digite um nome..."
                    />
                </label>
            </div>

            <div className="alunos-results">
                <h2>Lista de crianças/adolescentes</h2>

                <p className="alunos-empty">
                    Nenhuma criança/adolescente cadastrada.
                </p>
            </div>

            <div className="alunos-actions">
                <button
                    className="alunos-button alunos-button-primary"
                    onClick={() => window.print()}
                >
                    Imprimir
                </button>

                <button
                    className="alunos-button alunos-button-secondary"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>
            </div>
        </section>
    )
}

export default Alunos
