function ComposicaoFamiliar() {
    return (
        <section>
            <h2>5. Composição Familiar</h2>

            <div>
                <label>
                    Quem mora na casa com a criança/adolescente?
                    <textarea />
                </label>
            </div>

            <div>
                <h3>Integrantes da família</h3>

                <label>
                    Nome
                    <input type="text" />
                </label>

                <label>
                    Vínculo
                    <input type="text" />
                </label>

                <label>
                    Idade
                    <input type="number" />
                </label>

                <label>
                    Escolaridade
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Como você descreveria a organização da família no dia a dia?
                    <textarea />
                </label>
            </div>

            <div>
                <p>Há outras pessoas que auxiliam no cuidado?</p>

                <label>
                    <input type="radio" name="auxilio_cuidado" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="auxilio_cuidado" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <label>
                    Existe algum membro da família em situação de adoecimento,
                    dependência química ou privação de liberdade?
                    <textarea />
                </label>
            </div>
        </section>
    )
}

export default ComposicaoFamiliar
