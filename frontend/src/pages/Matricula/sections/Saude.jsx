
import './Saude.css'

function Saude() {
    return (
        <section className="saude">
            <h2 className="saude-titulo">
                4. Saúde e Acompanhamento
            </h2>

            <p className="saude-descricao">
                Registre as informações de saúde relevantes para o
                acompanhamento da criança ou adolescente no SCFV.
            </p>

            {/* Alergias */}
            <div className="saude-bloco">
                <h3>Alergias</h3>

                <fieldset className="saude-pergunta">
                    <legend>
                        A criança/adolescente possui alguma alergia?
                    </legend>

                    <div className="saude-opcoes">
                        <label>
                            <input
                                type="radio"
                                name="possuiAlergia"
                                value="sim"
                                required
                            />
                            Sim
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="possuiAlergia"
                                value="nao"
                            />
                            Não
                        </label>
                    </div>
                </fieldset>

                <label className="saude-campo">
                    Se sim, qual?
                    <textarea
                        name="detalhesAlergia"
                        rows="3"
                        placeholder="Descreva, se aplicável"
                    />
                </label>
            </div>

            {/* Medicação */}
            <div className="saude-bloco">
                <h3>Uso de medicação</h3>

                <fieldset className="saude-pergunta">
                    <legend>
                        Faz uso de medicação contínua?
                    </legend>

                    <div className="saude-opcoes">
                        <label>
                            <input
                                type="radio"
                                name="usaMedicacao"
                                value="sim"
                                required
                            />
                            Sim
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="usaMedicacao"
                                value="nao"
                            />
                            Não
                        </label>
                    </div>
                </fieldset>

                <label className="saude-campo">
                    Se sim, qual?
                    <textarea
                        name="detalhesMedicacao"
                        rows="3"
                        placeholder="Informe, se aplicável"
                    />
                </label>
            </div>

            {/* Condições de saúde */}
            <div className="saude-bloco">
                <h3>Condições de saúde</h3>

                <fieldset className="saude-pergunta">
                    <legend>
                        Possui alguma condição de saúde diagnosticada?
                    </legend>

                    <div className="saude-opcoes">
                        <label>
                            <input
                                type="radio"
                                name="possuiCondicaoSaude"
                                value="sim"
                                required
                            />
                            Sim
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="possuiCondicaoSaude"
                                value="nao"
                            />
                            Não
                        </label>
                    </div>
                </fieldset>

                <label className="saude-campo">
                    Se sim, qual?
                    <textarea
                        name="detalhesCondicaoSaude"
                        rows="3"
                        placeholder="Descreva, se aplicável"
                    />
                </label>
            </div>

            {/* Internações e tratamentos */}
            <div className="saude-bloco">
                <h3>Internações e tratamentos</h3>

                <fieldset className="saude-pergunta">
                    <legend>
                        Já houve internações ou tratamentos relevantes?
                    </legend>

                    <div className="saude-opcoes">
                        <label>
                            <input
                                type="radio"
                                name="teveInternacao"
                                value="sim"
                                required
                            />
                            Sim
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="teveInternacao"
                                value="nao"
                            />
                            Não
                        </label>
                    </div>
                </fieldset>

                <label className="saude-campo">
                    Se sim, quais?
                    <textarea
                        name="detalhesInternacao"
                        rows="3"
                        placeholder="Descreva, se aplicável"
                    />
                </label>
            </div>

            {/* Acompanhamento profissional */}
            <div className="saude-bloco">
                <h3>Acompanhamento profissional</h3>

                <p className="saude-texto">
                    Realiza acompanhamento com algum destes profissionais?
                    Selecione todas as opções aplicáveis.
                </p>

                <div className="saude-opcoes saude-opcoes-checkbox">
                    <label>
                        <input
                            type="checkbox"
                            name="acompanhamentos"
                            value="psicologo"
                        />
                        Psicólogo
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="acompanhamentos"
                            value="psiquiatra"
                        />
                        Psiquiatra
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="acompanhamentos"
                            value="neurologista"
                        />
                        Neurologista
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="acompanhamentos"
                            value="outro"
                        />
                        Outro
                    </label>
                </div>

                <label className="saude-campo">
                    Outro profissional ou informação complementar
                    <input
                        type="text"
                        name="outroAcompanhamento"
                    />
                </label>
            </div>

            {/* Laudo ou diagnóstico */}
            <div className="saude-bloco">
                <h3>Laudo ou diagnóstico formal</h3>

                <p className="saude-texto">
                    Possui laudo ou diagnóstico formal? Selecione as opções
                    aplicáveis, conforme as informações fornecidas.
                </p>

                <div className="saude-opcoes saude-opcoes-checkbox">
                    <label>
                        <input
                            type="checkbox"
                            name="diagnosticos"
                            value="tdah"
                        />
                        TDAH
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="diagnosticos"
                            value="tea"
                        />
                        TEA
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="diagnosticos"
                            value="di"
                        />
                        DI
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="diagnosticos"
                            value="toc"
                        />
                        TOC
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="diagnosticos"
                            value="outro"
                        />
                        Outro
                    </label>
                </div>

                <label className="saude-campo">
                    Outro diagnóstico ou informação complementar
                    <input
                        type="text"
                        name="outroDiagnostico"
                    />
                </label>
            </div>

            {/* Orientações para a equipe */}
            <div className="saude-bloco">
                <h3>Orientações para a equipe</h3>

                <label className="saude-campo">
                    Há alguma orientação específica que a equipe precisa
                    saber?
                    <textarea
                        name="orientacoesEquipe"
                        rows="4"
                        placeholder="Registre informações relevantes para o acolhimento e acompanhamento"
                    />
                </label>
            </div>
        </section>
    )
}

export default Saude
