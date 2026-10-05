function Desenvolvimento() {
    return (
        <section>
            <h2>8. Desenvolvimento e Comportamento</h2>

            

            

            <div>
                <label>
                    Como você descreveria a criança/adolescente?
                    <textarea />
                </label>
            </div>

            

            <div>
                <p>Ele(a) expressa sentimentos com facilidade?</p>

                <label>
                    <input type="radio" name="expressa_sentimentos" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="expressa_sentimentos" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <p>Apresenta:</p>

                <label>
                    <input type="checkbox" value="timidez" />
                    Timidez excessiva
                </label>

                <label>
                    <input type="checkbox" value="agressividade" />
                    Agressividade
                </label>

                <label>
                    <input type="checkbox" value="isolamento" />
                    Isolamento
                </label>

                <label>
                    <input type="checkbox" value="outros" />
                    Outros
                </label>
            </div>

            <div>
                <p>Houve mudanças recentes de comportamento?</p>

                <label>
                    <input type="checkbox" value="agitacao" />
                    Agitação
                </label>

                <label>
                    <input type="checkbox" value="ansiedade" />
                    Ansiedade
                </label>
            </div>

            <div>
                <label>
                    Como reage a regras e limites?
                    <textarea />
                </label>
            </div>

            <h2>9. Vínculos Familiares</h2>

            <div>
                <label>
                    Como é a relação da criança/adolescente com os responsáveis?
                    <textarea />
                </label>
            </div>
            
            
            
            <div>
                <p>Existem momentos de convivência em família?</p>

                <label>
                    <input type="radio" name="convivencia_familiar" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="convivencia_familiar" value="nao" />
                    Não
                </label>
            </div>
            
            <div>
                <label>
                    Quais?
                    <textarea />
                </label>
            </div>
            
            <div>
                <label>
                    Há conflitos frequentes? Como são resolvidos?
                    <textarea />
                </label>
            </div>
            
            
            
            
            

            

            <h2>10. Situações de Atenção</h2>

            <div>
                <p>A família já passou ou passa por alguma situação difícil recente?</p>

                <label>
                    <input type="radio" name="situacao_dificil" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="situacao_dificil" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <p>Já houve:</p>

                <label>
                    <input type="checkbox" value="violencia_domestica" />
                    Violência doméstica
                </label>

                <label>
                    <input type="checkbox" value="negligencia" />
                    Negligência
                </label>

                <label>
                    <input type="checkbox" value="trabalho_infantil" />
                    Trabalho infantil
                </label>

                <label>
                    <input type="checkbox" value="separacoes_conflituosas" />
                    Separações conflituosas
                </label>

                <label>
                    <input type="checkbox" value="alcool_drogas" />
                    Uso de álcool/drogas na família
                </label>

                <label>
                    <input type="checkbox" value="membros_reclusos" />
                    Famílias com membros reclusos ou egressos do sistema prisional
                </label>

                <label>
                    <input type="checkbox" value="outros" />
                    Outros
                </label>
            </div>

            <div>
                <p>A família já foi acompanhada por:</p>

                <label>
                    <input type="checkbox" value="cras" />
                    CRAS
                </label>

                <label>
                    <input type="checkbox" value="creas" />
                    CREAS
                </label>

                <label>
                    <input type="checkbox" value="conselho_tutelar" />
                    Conselho Tutelar
                </label>

                <label>
                    <input type="checkbox" value="outros" />
                    Outros
                </label>
            </div>

            <div>
                <label>
                    Existe algo importante que a equipe precisa saber para melhor acolher?
                    <textarea />
                </label>
            </div>
        </section>
    )
}

export default Desenvolvimento
