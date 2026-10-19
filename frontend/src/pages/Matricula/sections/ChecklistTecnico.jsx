
import './ChecklistTecnico.css'

const gruposChecklist = [
    {
        titulo: 'Alta prioridade',
        descricao: 'Situações que exigem atenção prioritária da equipe.',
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
        descricao: 'Aspectos que precisam ser acompanhados pela equipe.',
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
        descricao: 'Outros aspectos relevantes para o acompanhamento.',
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
            <div className="checklist-cabecalho">
                <h2>15. Checklist Técnico de Vulnerabilidade</h2>
                <p>
                    Registre os aspectos identificados durante o
                    acompanhamento técnico.
                </p>
            </div>

            <div className="checklist-grupos">
                {gruposChecklist.map((grupo) => (
                    <fieldset
                        className={`checklist-grupo checklist-${grupo.classe}`}
                        key={grupo.classe}
                    >
                        <legend>{grupo.titulo}</legend>

                        <p className="checklist-descricao">
                            {grupo.descricao}
                        </p>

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
                        placeholder="Informe a classificação"
                    />
                </div>

                <div className="checklist-campo">
                    <label htmlFor="encaminhamentos-tecnicos">
                        Encaminhamentos sugeridos
                    </label>
                    <textarea
                        id="encaminhamentos-tecnicos"
                        name="encaminhamentosTecnicos"
                        rows="4"
                        placeholder="Descreva os encaminhamentos sugeridos"
                    />
                </div>
            </div>

            <div className="checklist-observacao">
                <h2>16. Observação Técnica</h2>

                <div className="checklist-campo">
                    <label htmlFor="observacao-tecnica">
                        Observações da equipe
                    </label>
                    <textarea
                        id="observacao-tecnica"
                        name="observacaoTecnica"
                        rows="5"
                        placeholder="Registre observações relevantes para o acompanhamento"
                    />
                </div>
            </div>
        </section>
    )
}

export default ChecklistTecnico
