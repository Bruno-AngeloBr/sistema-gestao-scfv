function Expectativas() {
    return (
        <section>
            <h2>11. Expectativas em relação ao SCFV</h2>

            <div>
                <label>
                    Por que decidiu inscrever a criança/adolescente?
                    <textarea />
                </label>
            </div>

            <div>
                <label>
                    O que espera que ele(a) desenvolva no serviço?
                    <textarea />
                </label>
            </div>

            <h2>12. Participação Familiar</h2>

            <div>
                <p>Você tem disponibilidade para participar de reuniões/atividades?</p>

                <label>
                    <input type="radio" name="participacao_familiar" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="participacao_familiar" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <p>Como prefere receber informações?</p>

                <label>
                    <input type="checkbox" value="whatsapp" />
                    WhatsApp
                </label>

                <label>
                    <input type="checkbox" value="ligacao" />
                    Ligação
                </label>

                <label>
                    <input type="checkbox" value="recado" />
                    Recado
                </label>
            </div>

            <div>
                <label>
                    Existe alguma dificuldade para participar?
                    <textarea />
                </label>
            </div>

            <h2>13. Participa de outra Instituição, projeto ou atividade no contraturno?</h2>

            <div>
                <label>
                    <input type="radio" name="outra_atividade" value="sim" />
                    Sim
                </label>

                <label>
                    <input type="radio" name="outra_atividade" value="nao" />
                    Não
                </label>
            </div>

            <div>
                <p>Nome da Instituição/projeto:</p>

                <label>
                    <input type="checkbox" value="abda" />
                    ABDA
                </label>

                <label>
                    <input type="checkbox" value="robotica" />
                    Robótica
                </label>

                <label>
                    <input type="checkbox" value="outros" />
                    Outros
                </label>
            </div>

            <div>
                <label>
                    Dias da semana
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Horários
                    <input type="text" />
                </label>
            </div>

            <h2>14. Termo de Responsabilidade</h2>

            <p>
                Declaro que as informações prestadas são verdadeiras
                e me comprometo a:
            </p>

            <label>
                <input type="checkbox" />
                Manter os dados atualizados
            </label>

            <label>
                <input type="checkbox" />
                Informar ausências ou desistência
            </label>

            <label>
                <input type="checkbox" />
                Participar das atividades propostas
            </label>

            <label>
                <input type="checkbox" />
                Respeitar as normas do serviço
            </label>
        </section>
    )
}

export default Expectativas
