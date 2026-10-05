function CondicoesDeVida() {
    return (
        <section>
            <h2>6. Condições de Vida e Rotina</h2>

            <div>
                <p>Tipo de moradia</p>

                <label>
                    <input type="radio" name="moradia" value="propria" />
                    Própria
                </label>

                <label>
                    <input type="radio" name="moradia" value="alugada" />
                    Alugada
                </label>

                <label>
                    <input type="radio" name="moradia" value="cedida" />
                    Cedida
                </label>
            </div>

           

            <div>
                <label>
                    Nº de cômodos
                    <input type="number" />
                </label>
            </div>

            <div>
                <label>
                    Como é a rotina diária da criança/adolescente?
                    <textarea />
                </label>
            </div>


            <div>
                <label>
                    Com quem fica no período fora da escola?
                    <textarea />
                </label>
            </div>


            <div>
                <p>A família enfrenta alguma dificuldade atualmente?</p>

                <label>
                    <input type="checkbox" value="financeira" />
                    Financeira
                </label>

                <label>
                    <input type="checkbox" value="moradia" />
                    Moradia
                </label>

                <label>
                    <input type="checkbox" value="alimentacao" />
                    Alimentação
                </label>

                <label>
                    <input type="checkbox" value="acesso_servicos" />
                    Acesso a serviços
                </label>

                <label>
                    <input type="checkbox" value="outros" />
                    Outros
                </label>
            </div>

            <div>
                <label>
                    A família conta com rede de apoio? Qual?
                    <textarea />
                </label>
            </div>


            <h2>7. Vida Escolar</h2>

            <div>
                <p>Está matriculado na escola?</p>

                <label>
                    <input type="radio" name="matriculado_escola" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="matriculado_escola" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <label>
                    Ano/série
                    <input type="text" />
                </label>
            </div>

              <div>
                <label>
                    Turno
                    <input type="text" />
                </label>
            </div>

            <div>
                <p>Frequenta a escola regularmente?</p>

                <label>
                    <input type="radio" name="frequenta_escola" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="frequenta_escola" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <p>Já apresentou faltas frequentes?</p>

                <label>
                    <input type="radio" name="faltas_frequentes" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="faltas_frequentes" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <label>
                    Por que?
                    <input type="text" />
                </label>
            </div>

            <div>
                <p>Possui dificuldades de aprendizagem?</p>

                <label>
                    <input type="radio" name="dificuldade_aprendizagem" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="dificuldade_aprendizagem" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <p>Já houve problemas de comportamento na escola?</p>

                <label>
                    <input type="radio" name="problemas_escola" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="problemas_escola" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <label>
                    A escola já acionou a família? Em quais situações?
                    <textarea />
                </label>
            </div>

            <div>
                <label>
                    Como é a relação com colegas e professores?
                    <textarea />
                </label>
            </div>
        </section>
    )
}

export default CondicoesDeVida