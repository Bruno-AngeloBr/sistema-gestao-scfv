function Atividades() {
    return (
        <section>
            <h2>14. Atividades</h2>

            <div>
                <p>Quais atividades a criança/adolescente irá participar?</p>

                <label>
                    <input type="checkbox" value="judo" />
                    Judô
                </label>

                <label>
                    <input type="checkbox" value="robotica" />
                    Robótica
                </label>

                <label>
                    <input type="checkbox" value="informatica" />
                    Informática
                </label>

                <label>
                    <input type="checkbox" value="atletismo" />
                    Atletismo
                </label>

                <label>
                    <input type="checkbox" value="volei" />
                    Vôlei
                </label>
            </div>

            <div>
                <p>Período</p>

                <label>
                    <input type="radio" name="periodo" value="manha" />
                    Manhã
                </label>

                <label>
                    <input type="radio" name="periodo" value="tarde" />
                    Tarde
                </label>
            </div>
        </section>
    )
}

export default Atividades
