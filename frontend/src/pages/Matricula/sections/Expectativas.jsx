import './Expectativas.css'

function Expectativas() {
    return (
        <section className="expectativas">
            <div className="expectativas-colunas">
                <div className="expectativas-coluna">
                    <h2>11. Expectativas em relação ao SCFV</h2>

                    <label className="expectativas-campo">
                        Por que decidiu inscrever a criança/adolescente?
                        <textarea
                            name="motivoInscricao"
                            rows="2"
                        />
                    </label>

                    <label className="expectativas-campo">
                        O que espera que ele(a) desenvolva no serviço?
                        <textarea
                            name="expectativasServico"
                            rows="2"
                        />
                    </label>

                    <h2>12. Participação Familiar</h2>

                    <fieldset className="expectativas-grupo">
                        <legend>
                            Você tem disponibilidade para participar de
                            reuniões/atividades?
                        </legend>
                        <div className="expectativas-opcoes">
                            <label>
                                <input
                                    type="radio"
                                    name="disponibilidadeParticipacao"
                                    value="sim"
                                />
                                Sim
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="disponibilidadeParticipacao"
                                    value="nao"
                                />
                                Não
                            </label>
                        </div>
                    </fieldset>

                    <fieldset className="expectativas-grupo">
                        <legend>Como prefere receber informações?</legend>
                        <div className="expectativas-opcoes">
                            <label>
                                <input
                                    type="checkbox"
                                    name="preferenciaContato"
                                    value="whatsapp"
                                />
                                WhatsApp
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="preferenciaContato"
                                    value="ligacao"
                                />
                                Ligação
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="preferenciaContato"
                                    value="recado"
                                />
                                Recado
                            </label>
                        </div>
                    </fieldset>

                    <label className="expectativas-campo">
                        Existe alguma dificuldade para participar?
                        <textarea
                            name="dificuldadeParticipacao"
                            rows="2"
                        />
                    </label>
                </div>

                <div className="expectativas-coluna">
                    <fieldset className="expectativas-grupo">
                        <legend>
                            13. Participa de outra Instituição, projeto ou
                            atividade no contraturno?
                        </legend>
                        <div className="expectativas-opcoes">
                            <label>
                                <input
                                    type="radio"
                                    name="participaOutraAtividade"
                                    value="sim"
                                />
                                Sim
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="participaOutraAtividade"
                                    value="nao"
                                />
                                Não
                            </label>
                        </div>
                    </fieldset>

                    <fieldset className="expectativas-grupo">
                        <legend>Nome da Instituição/projeto:</legend>
                        <div className="expectativas-opcoes">
                            <label>
                                <input
                                    type="checkbox"
                                    name="outraInstituicao"
                                    value="abda"
                                />
                                ABDA
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="outraInstituicao"
                                    value="robotica"
                                />
                                Robótica
                            </label>
                            <label className="expectativas-outros">
                                <input
                                    type="checkbox"
                                    name="outraInstituicao"
                                    value="outros"
                                />
                                Outros
                                <input
                                    className="expectativas-outros-detalhe"
                                    type="text"
                                    name="outraInstituicaoDescricao"
                                    aria-label="Descreva outra instituição ou projeto"
                                />
                            </label>
                        </div>
                    </fieldset>

                    <div className="expectativas-campo">
                        <label htmlFor="diasOutraAtividade">
                            Dias da semana:
                        </label>
                        <input
                            id="diasOutraAtividade"
                            name="diasOutraAtividade"
                            type="text"
                        />
                    </div>

                    <div className="expectativas-campo">
                        <label htmlFor="horariosOutraAtividade">
                            Horários:
                        </label>
                        <input
                            id="horariosOutraAtividade"
                            name="horariosOutraAtividade"
                            type="text"
                        />
                    </div>

                    <h2>14. Termo de Responsabilidade</h2>

                    <p className="expectativas-termo">
                        Declaro que as informações prestadas são verdadeiras e
                        me comprometo a:
                    </p>

                    <div className="expectativas-opcoes expectativas-termo-opcoes">
                        <label>
                            <input
                                type="checkbox"
                                name="compromissos"
                                value="dados-atualizados"
                            />
                            Manter os dados atualizados
                        </label>
                        <label>
                            <input
                                type="checkbox"
                                name="compromissos"
                                value="informar-ausencias"
                            />
                            Informar ausências ou desistência
                        </label>
                        <label>
                            <input
                                type="checkbox"
                                name="compromissos"
                                value="participar-atividades"
                            />
                            Participar das atividades propostas
                        </label>
                        <label>
                            <input
                                type="checkbox"
                                name="compromissos"
                                value="respeitar-normas"
                            />
                            Respeitar as normas do serviço
                        </label>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Expectativas
