import './Desenvolvimento.css'

function Desenvolvimento() {
    return (
        <section className="desenvolvimento">
            <div className="desenvolvimento-colunas">
                <div className="desenvolvimento-coluna">
                    <h2>8. Desenvolvimento e Comportamento</h2>

                    <label className="desenvolvimento-campo">
                        Como você descreveria a criança/adolescente?
                        <textarea name="descricaoParticipante" rows="2" />
                    </label>

                    <fieldset className="desenvolvimento-grupo">
                        <legend>Ele(a) expressa sentimentos com facilidade?</legend>
                        <div className="desenvolvimento-opcoes">
                            <label>
                                <input
                                    type="radio"
                                    name="expressaSentimentos"
                                    value="sim"
                                />
                                Sim
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="expressaSentimentos"
                                    value="nao"
                                />
                                Não
                            </label>
                        </div>
                    </fieldset>

                    <fieldset className="desenvolvimento-grupo">
                        <legend>Apresenta:</legend>
                        <div className="desenvolvimento-opcoes">
                            <label>
                                <input
                                    type="checkbox"
                                    name="comportamentos"
                                    value="timidez"
                                />
                                Timidez excessiva
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="comportamentos"
                                    value="agressividade"
                                />
                                Agressividade
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="comportamentos"
                                    value="isolamento"
                                />
                                Isolamento
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="comportamentos"
                                    value="agitacao"
                                />
                                Agitação
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="comportamentos"
                                    value="ansiedade"
                                />
                                Ansiedade
                            </label>
                            <label className="desenvolvimento-outros">
                                <input
                                    type="checkbox"
                                    name="comportamentos"
                                    value="outros"
                                />
                                Outros
                                <input
                                    className="desenvolvimento-outros-detalhe"
                                    type="text"
                                    name="outrosComportamentos"
                                    aria-label="Descreva outros comportamentos"
                                />
                            </label>
                        </div>
                    </fieldset>

                    <label className="desenvolvimento-campo">
                        Houve mudanças recentes de comportamento?
                        <textarea
                            name="mudancasComportamento"
                            rows="2"
                        />
                    </label>

                    <label className="desenvolvimento-campo">
                        Como reage a regras e limites?
                        <textarea name="reacaoRegras" rows="2" />
                    </label>

                    <h2>9. Vínculos Familiares</h2>

                    <label className="desenvolvimento-campo">
                        Como é a relação da criança/adolescente com os
                        responsáveis?
                        <textarea name="relacaoResponsaveis" rows="2" />
                    </label>
                </div>

                <div className="desenvolvimento-coluna">
                    <fieldset className="desenvolvimento-grupo">
                        <legend>
                            Existem momentos de convivência em família? Quais?
                        </legend>
                        <textarea
                            name="convivenciaFamiliar"
                            rows="2"
                            aria-label="Momentos de convivência em família"
                        />
                    </fieldset>

                    <label className="desenvolvimento-campo">
                        Há conflitos frequentes? Como são resolvidos?
                        <textarea name="conflitosFamiliares" rows="2" />
                    </label>

                    <h2>10. Situações de Atenção (abordagem sensível)</h2>

                    <fieldset className="desenvolvimento-grupo">
                        <legend>
                            A família já passou ou passa por alguma situação
                            difícil recente?
                        </legend>
                        <div className="desenvolvimento-opcoes">
                            <label>
                                <input
                                    type="radio"
                                    name="situacaoDificil"
                                    value="sim"
                                />
                                Sim
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="situacaoDificil"
                                    value="nao"
                                />
                                Não
                            </label>
                        </div>
                    </fieldset>

                    <fieldset className="desenvolvimento-grupo">
                        <legend>Já houve:</legend>
                        <div className="desenvolvimento-opcoes">
                            <label>
                                <input
                                    type="checkbox"
                                    name="situacoesAtencao"
                                    value="violencia-domestica"
                                />
                                Violência doméstica
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="situacoesAtencao"
                                    value="negligencia"
                                />
                                Negligência
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="situacoesAtencao"
                                    value="trabalho-infantil"
                                />
                                Trabalho infantil
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="situacoesAtencao"
                                    value="separacoes-conflituosas"
                                />
                                Separações conflituosas
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="situacoesAtencao"
                                    value="alcool-drogas"
                                />
                                Uso de álcool/drogas na família
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="situacoesAtencao"
                                    value="membros-reclusos"
                                />
                                Familiares reclusos ou egressos do sistema
                                prisional
                            </label>
                            <label className="desenvolvimento-outros">
                                <input
                                    type="checkbox"
                                    name="situacoesAtencao"
                                    value="outros"
                                />
                                Outros
                                <input
                                    className="desenvolvimento-outros-detalhe"
                                    type="text"
                                    name="outrasSituacoesAtencao"
                                    aria-label="Descreva outras situações de atenção"
                                />
                            </label>
                        </div>
                    </fieldset>

                    <fieldset className="desenvolvimento-grupo">
                        <legend>A família já foi acompanhada por:</legend>
                        <div className="desenvolvimento-opcoes">
                            <label>
                                <input
                                    type="checkbox"
                                    name="servicosAcompanhamento"
                                    value="cras"
                                />
                                CRAS
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="servicosAcompanhamento"
                                    value="creas"
                                />
                                CREAS
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="servicosAcompanhamento"
                                    value="conselho-tutelar"
                                />
                                Conselho tutelar
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="servicosAcompanhamento"
                                    value="saude"
                                />
                                Saúde
                            </label>
                            <label className="desenvolvimento-outros">
                                <input
                                    type="checkbox"
                                    name="servicosAcompanhamento"
                                    value="outros"
                                />
                                Outros
                                <input
                                    className="desenvolvimento-outros-detalhe"
                                    type="text"
                                    name="outrosServicosAcompanhamento"
                                    aria-label="Descreva outros serviços de acompanhamento"
                                />
                            </label>
                        </div>
                    </fieldset>

                    <label className="desenvolvimento-campo">
                        Existe algo importante que a equipe precisa saber para
                        melhor acolher?
                        <textarea name="informacoesAcolhimento" rows="2" />
                    </label>
                </div>
            </div>
        </section>
    )
}

export default Desenvolvimento
