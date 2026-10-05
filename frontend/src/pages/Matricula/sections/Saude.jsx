function Saude() {
    return (
        <section>
            <h2>4. Saúde e acompanhamento</h2>

            <div>
                <p>A criança ou adolescente possui alguma alergia?</p>

                <label>
                    <input
                        type="radio"
                        name="alergia"
                        value="sim"
                    />
                    Sim
                </label>

                <label>
                    <input
                        type="radio"
                        name="alergia"
                        value="nao"
                    />
                    Não
                </label>
            </div>

            <div>
                <label>
                    Se sim, qual?
                    <textarea />
                </label>
            </div>

            <div>
                <p>A criança ou adolescente faz uso contínuo de algum medicamento?</p>

                <label>
                    <input
                        type="radio"
                        name="medicamento"
                        value="sim"
                    />
                    Sim
                </label>

                <label>
                    <input
                        type="radio"
                        name="medicamento"
                        value="nao"
                    />
                    Não
                </label>
            </div>

            <div>
                <label>
                    Se sim, qual?
                    <textarea />
                </label>
            </div>

            <div>
                <p>A criança ou adolescente possui alguma condição de saúde diagnosticada?</p>

                <label>
                    <input
                        type="radio"
                        name="condicao_saude"
                        value="sim"
                    />
                    Sim
                </label>

                <label>
                    <input
                        type="radio"
                        name="condicao_saude"
                        value="nao"
                    />
                    Não
                </label>
            </div>

            <div>
                <label>
                    Se sim, qual?
                    <textarea />
                </label>
            </div>

            <div>
                <p>Já houve internações ou tratamentos relevantes?</p>

                <label>
                    <input
                        type="radio"
                        name="internacao"
                        value="sim"
                    />
                    Sim
                </label>

                <label>
                    <input
                        type="radio"
                        name="internacao"
                        value="nao"
                    />
                    Não
                </label>
            </div>

            <div>
                <label>
                    Se sim, qual?
                    <textarea />
                </label>
            </div>

            <div>
                <p>A criança ou adolescente realiza acompanhamento com algum profissional?</p>

                <label>
                    <input
                        type="checkbox"
                        value="psicologo"
                    />
                    Psicólogo
                </label>

                <label>
                    <input
                        type="checkbox"
                        value="psiquiatra"
                    />
                    Psiquiatra
                </label>

                <label>
                    <input
                        type="checkbox"
                        value="neurologista"
                    />
                    Neurologista
                </label>

                <label>
                    <input
                        type="checkbox"
                        value="outro"
                    />
                    Outro
                </label>
            </div>

            <div>
                <p>Possui diagnóstico ou laudo formal?</p>

                <label>
                    <input
                        type="radio"
                        name="laudo"
                        value="tdh"
                    />
                    TDAH
                </label>

                <label>
                    <input
                        type="radio"
                        name="laudo"
                        value="tea"
                    />
                    TEA
                </label>

                <label>
                    <input
                        type="radio"
                        name="laudo"
                        value="di"
                    />
                    DI
                </label>

                <label>
                    <input
                        type="radio"
                        name="laudo"
                        value="toc"
                    />
                    TOC
                </label>

                <label>
                    <input
                        type="radio"
                        name="laudo"
                        value="outro"
                    />
                    Outro
                </label>
            </div>

            <div>
                <label>
                    Orientações / Observações
                    <textarea />
                </label>
            </div>
        </section>
    )
}

export default Saude
