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
        </section>
    )
}

export default Identificacao

//Os dados dos responsaveis ficam aqui também. Preciso criar outra section? (pesquisar)