import './ComposicaoFamiliar.css'

function ComposicaoFamiliar() {
    return (
        <section className="composicao-familiar">
            <h2 className="composicao-titulo">5. Composição Familiar</h2>

            <div className="composicao-bloco">
                <p className="composicao-ajuda">
                    Quem mora na mesma casa com a criança/adolescente?
                </p>

                <div className="composicao-tabela-wrapper">
                    <table className="composicao-tabela">
                        <thead>
                            <tr>
                                <th scope="col">Nome</th>
                                <th scope="col">Vínculo</th>
                                <th scope="col">Idade</th>
                                <th scope="col">Escolaridade</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4, 5].map((numero) => (
                                <tr key={numero}>
                                    <td>
                                        <input
                                            type="text"
                                            name={`moradorNome${numero}`}
                                            aria-label={`Nome do morador ${numero}`}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            name={`moradorVinculo${numero}`}
                                            aria-label={`Vínculo do morador ${numero}`}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            name={`moradorIdade${numero}`}
                                            aria-label={`Idade do morador ${numero}`}
                                            min="0"
                                            max="120"
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            name={`moradorEscolaridade${numero}`}
                                            aria-label={`Escolaridade do morador ${numero}`}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <label className="composicao-campo">
                Como você descreveria a organização da família no dia a dia?
                <textarea name="organizacaoFamiliar" rows="2" />
            </label>

            <label className="composicao-campo">
                Há outras pessoas que auxiliam nos cuidados? Quem?
                <textarea name="detalhesRedeApoio" rows="2" />
            </label>

            <label className="composicao-campo">
                Existe algum membro da família em situação de adoecimento,
                dependência química ou privação de liberdade?
                <textarea name="situacoesFamiliares" rows="2" />
            </label>
        </section>
    )
}

export default ComposicaoFamiliar
