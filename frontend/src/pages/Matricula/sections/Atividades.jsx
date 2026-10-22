
import './Atividades.css'

const atividades = [
    { valor: 'judo', nome: 'Judô' },
    { valor: 'robotica', nome: 'Robótica' },
    { valor: 'informatica', nome: 'Informática' },
    { valor: 'atletismo', nome: 'Atletismo' },
    { valor: 'volei', nome: 'Vôlei' },
]

function Atividades() {
    return (
        <section className="atividades-section">
            <div className="atividades-cabecalho">
                <h2>Atividades do SCFV</h2>
                <p>
                    Selecione as atividades das quais a criança ou o
                    adolescente irá participar.
                </p>
            </div>

            <fieldset className="atividades-grupo">
                <legend>Atividades desejadas</legend>

                <div className="atividades-opcoes">
                    {atividades.map((atividade) => (
                        <label
                            className="atividade-opcao"
                            key={atividade.valor}
                        >
                            <input
                                type="checkbox"
                                name="atividades"
                                value={atividade.valor}
                            />
                            <span>{atividade.nome}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <fieldset className="atividades-grupo">
                <legend>Período de participação</legend>

                <div className="atividades-opcoes atividades-periodos">
                    <label className="atividade-opcao">
                        <input
                            type="radio"
                            name="periodo"
                            value="manha"
                        />
                        <span>Manhã</span>
                    </label>

                    <label className="atividade-opcao">
                        <input
                            type="radio"
                            name="periodo"
                            value="tarde"
                        />
                        <span>Tarde</span>
                    </label>
                </div>
            </fieldset>
        </section>
    )
}

export default Atividades
