function Identificacao() {
    return (
        <section>
            <h2>1. Identificação da Criança/Adolescente</h2>

            <div>
                <label>
                    Nome completo
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Data de nascimento
                    <input type="date" />
                </label>
            </div>

            <div>
                <label>
                    Idade
                    <input type="number" />
                </label>
            </div>

            <div>
                <label>
                    Sexo
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    RG
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    CPF
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Endereço
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Bairro
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Turma no SCFV
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    A criança ou adolescente possui alguma necessidade específica? Qual?
                    <textarea />
                </label>
            </div>

            <h2>2. Dados dos responsaveis</h2>

            <div>
                <label>
                    Nome do responsável principal
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Grau de parentesco
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Telefone
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    RG
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    CPF
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Profissão/Ocupação
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Local de trabalho
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Renda mensal
                    <input type="number" />
                </label>
            </div>

            <div>
                <label>
                    Nome do segundo responsável
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Grau de parentesco
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Telefone
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    RG
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    CPF
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Profissão/Ocupação
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Local de trabalho
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Renda mensal
                    <input type="number" />
                </label>
            </div>

            <div>
                <label>
                    Quem é o principal responsável pelos cuidados do dia a dia?
                    <input type="text" />
                </label>
            </div>

            <h2>3. Cadastro social - CadÚnico</h2>

            <div>
                <label>
                    Número do NIS da criança / adolescente:
                    <input type="number" />
                </label>
            </div>

            <div>
                <p>Recebe benefícios sociais? Quais?</p>

                <label>
                    <input type="checkbox" name="beneficio" value="bolsa_familia" />
                    Bolsa família
                </label>

                <label>
                    <input type="checkbox" name="beneficio" value="bpc" />
                    BPC
                </label>

                <label>
                    <input type="checkbox" name="beneficio" value="aux_brasil" />
                    Auxílio Brasil
                </label>

                <label>
                    <input type="checkbox" name="beneficio" value="outros" />
                    Outros
                </label>
            
            </div>

            <div>
                <label>
                    Valor R$
                    <input type="number" />
                </label>
            </div>

        </section>
    )
}

export default Identificacao