
import './ChecklistTecnico.css'

const gruposChecklist = [
    {
        titulo: 'Alta prioridade',
        classe: 'alta',
        itens: [
            { valor: 'violacao_direitos', texto: 'Violação de direitos' },
            { valor: 'negligencia', texto: 'Negligência' },
            { valor: 'violencia', texto: 'Violência' },
            { valor: 'abandono', texto: 'Abandono' },
        ],
    },
    {
        titulo: 'Média prioridade',
        classe: 'media',
        itens: [
            { valor: 'baixa_frequencia', texto: 'Baixa frequência escolar' },
            { valor: 'vulnerabilidade', texto: 'Vulnerabilidade socioeconômica' },
            { valor: 'conflitos_familiares', texto: 'Conflitos familiares' },
            { valor: 'sobrecarga_responsavel', texto: 'Sobrecarga do responsável' },
        ],
    },
    {
        titulo: 'Atenção',
        classe: 'atencao',
        itens: [
            { valor: 'dificuldade_socializacao', texto: 'Dificuldade de socialização' },
            { valor: 'problemas_comportamentais', texto: 'Problemas comportamentais' },
            { valor: 'pouca_participacao', texto: 'Pouca participação familiar' },
        ],
    },
]

function ChecklistTecnico() {
    return (
        <section className="checklist-section">
            <div className="checklist-colunas">
                <div className="checklist-prioridades">
                    <h2>15. Checklist Técnico de Vulnerabilidade (uso do profissional)</h2>

                    <div className="checklist-grupos">
                        {gruposChecklist.map((grupo) => (
                            <fieldset
                                className={`checklist-grupo checklist-${grupo.classe}`}
                                key={grupo.classe}
                            >
                                <legend>{grupo.titulo}</legend>

                                <div className="checklist-opcoes">
                                    {grupo.itens.map((item) => (
                                        <label
                                            className="checklist-opcao"
                                            key={item.valor}
                                        >
                                            <input
                                                type="checkbox"
                                                name="checklistTecnico"
                                                value={item.valor}
                                            />
                                            <span>{item.texto}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                        ))}
                    </div>

                    <div className="checklist-campos">
                        <div className="checklist-campo">
                            <label htmlFor="classificacao-tecnica">
                                Classificação
                            </label>
                            <input
                                id="classificacao-tecnica"
                                name="classificacaoTecnica"
                                type="text"
                            />
                        </div>

                        <div className="checklist-campo">
                            <label htmlFor="encaminhamentos-tecnicos">
                                Encaminhamentos sugeridos
                            </label>
                            <textarea
                                id="encaminhamentos-tecnicos"
                                name="encaminhamentosTecnicos"
                                rows="2"
                            />
                        </div>
                    </div>
                </div>

                <div className="checklist-observacao">
                    <h2>16. Observação Técnica (olhar psicossocial)</h2>
                    <textarea
                        id="observacao-tecnica"
                        name="observacaoTecnica"
                        rows="14"
                        aria-label="Observação técnica"
                    />
                </div>
            </div>
        </section>
    )
}

export default ChecklistTecnico
