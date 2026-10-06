function Alunos() {
    return (
        <section>
            <h1>Lista de Crianças/Adolescentes</h1>

            <div>
                <label>
                    Ordem
                    <select>
                        <option>Nome</option>
                    </select>
                </label>
            </div>

            <div>
                <label>
                    Filtrar
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Buscar nome
                    <input type="text" />
                </label>
            </div>

            <div>
                <h2>Lista de crianças/adolescentes</h2>

                <p>Nenhuma criança/adolescente cadastrada.</p>
            </div>

            <div>
                <button>Imprimir</button>
                <button>Voltar</button>
            </div>
        </section>
    )
}

export default Alunos