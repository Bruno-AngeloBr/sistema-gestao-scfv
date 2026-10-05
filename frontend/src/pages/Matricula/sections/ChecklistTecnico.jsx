function ChecklistTecnico() {
    return (
        <section>
            <h2>15. Checklist Técnico de Vulnerabilidade</h2>

            <h3>Alta prioridade</h3>

            <label>
                <input type="checkbox" value="violacao_direitos" />
                Violação de direitos
            </label>

            <label>
                <input type="checkbox" value="negligencia" />
                Negligência
            </label>

            <label>
                <input type="checkbox" value="violencia" />
                Violência
            </label>

            <label>
                <input type="checkbox" value="abandono" />
                Abandono
            </label>

            <h3>Média prioridade</h3>

            <label>
                <input type="checkbox" value="baixa_frequencia" />
                Baixa frequência escolar
            </label>

            <label>
                <input type="checkbox" value="vulnerabilidade" />
                Vulnerabilidade socioeconômica
            </label>

            <label>
                <input type="checkbox" value="conflitos_familiares" />
                Conflitos familiares
            </label>

            <label>
                <input type="checkbox" value="sobrecarga_responsavel" />
                Sobrecarga do responsável
            </label>

            <h3>Atenção</h3>

            <label>
                <input type="checkbox" value="dificuldade_socializacao" />
                Dificuldade de socialização
            </label>

            <label>
                <input type="checkbox" value="problemas_comportamentais" />
                Problemas comportamentais
            </label>

            <label>
                <input type="checkbox" value="pouca_participacao" />
                Pouca participação familiar
            </label>

            <div>
                <label>
                    Classificação
                    <input type="text" />
                </label>
            </div>

            <div>
                <label>
                    Encaminhamentos sugeridos
                    <textarea />
                </label>
            </div>

            <h2>16. Observação Técnica</h2>

            <div>
                <label>
                    
                    <textarea />
                </label>
            </div>

            
        </section>
    )
}

export default ChecklistTecnico
