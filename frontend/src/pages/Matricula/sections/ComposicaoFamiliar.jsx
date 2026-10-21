
import './ComposicaoFamiliar.css'

function ComposicaoFamiliar() {
    return (
        <section className="composicao-familiar">
            <h2 className="composicao-titulo">
                5. Composição Familiar
            </h2>

            <p className="composicao-descricao">
                Conheça a composição da família e a rede de apoio da criança
                ou adolescente.
            </p>

            {/* Pessoas que moram na residência */}
            <div className="composicao-bloco">
                <h3>Moradores da residência</h3>

                <p className="composicao-ajuda">
                    Informe as pessoas que moram na mesma casa com a criança
                    ou adolescente.
                </p>

                <div className="composicao-tabela-wrapper">
                    <table className="composicao-tabela">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Vínculo</th>
                                <th>Idade</th>
                                <th>Escolaridade</th>
                            </tr>
                        </thead>

                        <tbody>
                            {[1, 2, 3, 4].map((numero) => (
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
                                            placeholder="Ex.: mãe"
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
                                            placeholder="Ex.: ensino médio"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="composicao-nota">
                    Os quatro espaços iniciais são um ponto de partida.
                    Se a família tiver mais moradores, poderemos adicionar
                    linhas dinamicamente em uma próxima etapa.
                </p>
            </div>

            {/* Organização familiar */}
            <div className="composicao-bloco">
                <h3>Organização familiar</h3>

                <label className="composicao-campo">
                    Como você descreveria a organização da família no dia a dia?
                    <textarea
                        name="organizacaoFamiliar"
                        rows="4"
                        placeholder="Descreva a rotina e a organização familiar..."
                    />
                </label>
            </div>

            {/* Rede de apoio */}
            <div className="composicao-bloco">
                <h3>Rede de apoio</h3>

                <fieldset className="composicao-pergunta">
                    <legend>
                        Há outras pessoas que auxiliam nos cuidados?
                    </legend>

                    <div className="composicao-opcoes">
                        <label>
                            <input
                                type="radio"
                                name="possuiRedeApoio"
                                value="sim"
                            />
                            Sim
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="possuiRedeApoio"
                                value="nao"
                            />
                            Não
                        </label>
                    </div>
                </fieldset>

                <label className="composicao-campo">
                    Se sim, quem são essas pessoas e como ajudam?
                    <textarea
                        name="detalhesRedeApoio"
                        rows="3"
                        placeholder="Informe, se aplicável..."
                    />
                </label>
            </div>

            {/* Situações familiares */}
            <div className="composicao-bloco">
                <h3>Situações que podem exigir atenção</h3>

                <label className="composicao-campo">
                    Existe algum membro da família em situação de adoecimento,
                    dependência química ou privação de liberdade?
                    <textarea
                        name="situacoesFamiliares"
                        rows="4"
                        placeholder="Registre apenas as informações relevantes para o acompanhamento..."
                    />
                </label>
            </div>
        </section>
    )
}

export default ComposicaoFamiliar
