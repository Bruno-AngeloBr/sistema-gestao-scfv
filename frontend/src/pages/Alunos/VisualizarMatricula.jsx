
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
import './VisualizarMatricula.css'

function VisualizarMatricula() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [matricula, setMatricula] = useState(null)
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')

    useEffect(() => {
        async function carregarFicha() {
            try {
                setCarregando(true)
                setErro('')

                const dados = await requisicaoApi(`/api/Matriculas/${id}`)
                setMatricula(dados)
            } catch (error) {
                console.error('Erro ao carregar ficha:', error)
                setErro(error.message || 'Não foi possível carregar a ficha.')
            } finally {
                setCarregando(false)
            }
        }

        carregarFicha()
    }, [id])

    function texto(valor) {
        if (valor === null || valor === undefined || valor === '') {
            return 'Não informado'
        }

        return valor
    }

    function booleano(valor) {
        if (valor === true) return 'Sim'
        if (valor === false) return 'Não'
        return 'Não informado'
    }

    function data(valor) {
        if (!valor) return 'Não informado'

        return new Date(valor).toLocaleDateString('pt-BR', {
            timeZone: 'UTC'
        })
    }

    function moeda(valor) {
        if (valor === null || valor === undefined) {
            return 'Não informado'
        }

        return Number(valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    }

    function statusMatricula(status) {
        const statusMap = {
            0: 'Ativa',
            1: 'Encerrada',
            2: 'Suspensa'
        }

        return statusMap[status] ?? 'Não informado'
    }

    function Campo({ titulo, valor }) {
        return (
            <div className="ficha-campo">
                <span>{titulo}</span>
                <strong>{texto(valor)}</strong>
            </div>
        )
    }

    function CampoSimNao({ titulo, valor }) {
        return (
            <Campo titulo={titulo} valor={booleano(valor)} />
        )
    }

    function Secao({ titulo, children }) {
        return (
            <section className="ficha-secao">
                <h2>{titulo}</h2>
                <div className="ficha-grid">
                    {children}
                </div>
            </section>
        )
    }

    if (carregando) {
        return (
            <section className="ficha-page">
                <p>Carregando ficha da matrícula...</p>
            </section>
        )
    }

    if (erro || !matricula) {
        return (
            <section className="ficha-page">
                <p className="ficha-erro">
                    {erro || 'Matrícula não encontrada.'}
                </p>

                <button onClick={() => navigate('/alunos')}>
                    Voltar para lista
                </button>
            </section>
        )
    }

    const crianca = matricula.crianca ?? {}
    const identificacao = matricula.identificacao ?? {}
    const saude = matricula.saude ?? {}
    const composicao = matricula.composicaoFamiliar ?? {}
    const condicoes = matricula.condicoesVidaRotina ?? {}
    const desenvolvimento = matricula.desenvolvimentoComportamento ?? {}
    const expectativa = matricula.expectativa ?? {}
    const checklist = matricula.checklistTecnico ?? {}

    return (
        <section className="ficha-page">

            {/* CABEÇALHO */}
            <header className="ficha-header">
                <div>
                    <h1>{texto(crianca.nomeCompleto)}</h1>
                    <p>Ficha de matrícula #{matricula.matriculaId}</p>
                </div>

                <span className="ficha-status">
                    {statusMatricula(matricula.status)}
                </span>
            </header>

            <div className="ficha-acoes">
                <button
                    className="ficha-botao ficha-botao-editar"
                    onClick={() => navigate(`/alunos/${id}/editar`)}
                >
                    Editar ficha
                </button>

                <button
                    className="ficha-botao"
                    onClick={() => navigate('/alunos')}
                >
                    Voltar para lista
                </button>

                <button
                    className="ficha-botao"
                    onClick={() => window.print()}
                >
                    Imprimir ficha
                </button>
            </div>

            {/* DADOS DA MATRÍCULA */}
            <Secao titulo="Dados da matrícula">
                <Campo titulo="Data da matrícula" valor={data(matricula.dataMatricula)} />
                <Campo titulo="Status" valor={statusMatricula(matricula.status)} />
                <Campo titulo="Turma ID" valor={matricula.turmaId ?? 'Sem turma atribuída'} />
            </Secao>

            {/* IDENTIFICAÇÃO DA CRIANÇA */}
            <Secao titulo="1. Identificação da criança">
                <Campo titulo="Nome completo" valor={crianca.nomeCompleto} />
                <Campo titulo="Data de nascimento" valor={data(crianca.dataNascimento)} />
                <Campo titulo="Idade" valor={crianca.idade != null ? `${crianca.idade} anos` : null} />
                <Campo titulo="Sexo" valor={crianca.sexo} />
                <Campo titulo="RG" valor={crianca.rg} />
                <Campo titulo="CPF" valor={crianca.cpf} />
                <Campo titulo="Endereço" valor={identificacao.endereco} />
                <Campo titulo="Bairro" valor={identificacao.bairro} />
                <Campo titulo="Necessidade específica" valor={identificacao.descricaoNecessidade} />
            </Secao>

            {/* RESPONSÁVEIS */}
            <Secao titulo="Responsáveis">
                <Campo titulo="Responsável 1" valor={identificacao.nomeDoResponsavel1} />
                <Campo titulo="Grau de parentesco" valor={identificacao.grauParentescoResponsavel1} />
                <Campo titulo="Telefone" valor={identificacao.telefoneDoResponsavel1} />
                <Campo titulo="RG" valor={identificacao.rgResponsavel1} />
                <Campo titulo="CPF" valor={identificacao.cpfResponsavel1} />
                <Campo titulo="Profissão" valor={identificacao.profissaoResponsavel1} />
                <Campo titulo="Local de trabalho" valor={identificacao.localDeTrabalhoResponsavel1} />
                <Campo titulo="Renda mensal" valor={moeda(identificacao.rendaMensalResponsavel1)} />

                <Campo titulo="Responsável 2" valor={identificacao.nomeDoResponsavel2} />
                <Campo titulo="Grau de parentesco" valor={identificacao.grauParentescoResponsavel2} />
                <Campo titulo="Telefone" valor={identificacao.telefoneDoResponsavel2} />
                <Campo titulo="RG" valor={identificacao.rgResponsavel2} />
                <Campo titulo="CPF" valor={identificacao.cpfResponsavel2} />
                <Campo titulo="Profissão" valor={identificacao.profissaoResponsavel2} />
                <Campo titulo="Local de trabalho" valor={identificacao.localDeTrabalhoResponsavel2} />
                <Campo titulo="Renda mensal" valor={moeda(identificacao.rendaMensalResponsavel2)} />

                <Campo titulo="Principal responsável no dia a dia" valor={identificacao.principalResponsavelDiaADia} />
                <Campo titulo="Número NIS" valor={identificacao.numeroNIS} />
                <CampoSimNao titulo="Recebe benefícios" valor={identificacao.recebeBeneficios} />
                <CampoSimNao titulo="Bolsa Família" valor={identificacao.bolsaFamilia} />
                <CampoSimNao titulo="BPC" valor={identificacao.bpc} />
                <CampoSimNao titulo="Auxílio Brasil" valor={identificacao.auxilioBrasil} />
                <CampoSimNao titulo="Outros benefícios" valor={identificacao.outros} />
                <Campo titulo="Valor do benefício" valor={moeda(identificacao.valorBeneficio)} />
            </Secao>

            {/* SAÚDE */}
            <Secao titulo="2. Saúde">
                <CampoSimNao titulo="Possui alergia" valor={saude.possuiAlergia} />
                <Campo titulo="Descrição da alergia" valor={saude.descricaoAlergia} />
                <CampoSimNao titulo="Usa medicação contínua" valor={saude.usaMedicacaoContinua} />
                <Campo titulo="Descrição da medicação" valor={saude.descricaoMedicacao} />
                <CampoSimNao titulo="Possui condição de saúde" valor={saude.possuiCondicaoSaude} />
                <Campo titulo="Descrição da condição" valor={saude.descricaoCondicaoSaude} />
                <CampoSimNao titulo="Teve internação" valor={saude.teveInternacao} />
                <Campo titulo="Descrição da internação" valor={saude.descricaoInternacao} />
                <CampoSimNao titulo="Acompanhamento psicológico" valor={saude.acompanhamentoPsicologo} />
                <CampoSimNao titulo="Acompanhamento psiquiátrico" valor={saude.acompanhamentoPsiquiatra} />
                <CampoSimNao titulo="Acompanhamento neurológico" valor={saude.acompanhamentoNeurologista} />
                <Campo titulo="Outro acompanhamento" valor={saude.outroAcompanhamento} />
                <CampoSimNao titulo="Possui laudo diagnóstico" valor={saude.possuiLaudoDiagnostico} />
                <CampoSimNao titulo="TDAH" valor={saude.tdah} />
                <CampoSimNao titulo="TEA" valor={saude.tea} />
                <CampoSimNao titulo="Deficiência intelectual" valor={saude.di} />
                <CampoSimNao titulo="TOC" valor={saude.toc} />
                <Campo titulo="Outro diagnóstico" valor={saude.outroDiagnostico} />
                <Campo titulo="Orientações específicas" valor={saude.orientacoesEspecificas} />
            </Secao>

            {/* COMPOSIÇÃO FAMILIAR */}
            <Secao titulo="3. Composição familiar">
                <Campo titulo="Organização familiar" valor={composicao.descricaoOrganizacaoFamilia} />
                <Campo titulo="Outras pessoas que auxiliam" valor={composicao.outrasPessoasQueAuxiliam} />
                <Campo titulo="Membros em situação de dificuldade" valor={composicao.membrosEmSituacaoDeDificuldade} />
            </Secao>

            <section className="ficha-secao">
                <h2>Familiares cadastrados</h2>

                {composicao.familiares?.length > 0 ? (
                    <div className="ficha-tabela-wrapper">
                        <table className="ficha-tabela">
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Vínculo</th>
                                    <th>Idade</th>
                                    <th>Escolaridade</th>
                                </tr>
                            </thead>

                            <tbody>
                                {composicao.familiares.map((familiar) => (
                                    <tr key={familiar.familiarId}>
                                        <td>{texto(familiar.nome)}</td>
                                        <td>{texto(familiar.vinculo)}</td>
                                        <td>{texto(familiar.idade)}</td>
                                        <td>{texto(familiar.escolaridade)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p>Não há familiares cadastrados.</p>
                )}
            </section>

            {/* CONDIÇÕES DE VIDA E ROTINA */}
            <Secao titulo="4. Condições de vida e rotina">
                <CampoSimNao titulo="Moradia própria" valor={condicoes.tipoMoradiaPropria} />
                <CampoSimNao titulo="Moradia alugada" valor={condicoes.tipoMoradiaAlugada} />
                <CampoSimNao titulo="Moradia cedida" valor={condicoes.tipoMoradiaCedida} />
                <Campo titulo="Número de cômodos" valor={condicoes.numeroDeComodos} />
                <Campo titulo="Descrição da rotina diária" valor={condicoes.descricaoRotinaDiaria} />
                <Campo titulo="Com quem fica fora da escola" valor={condicoes.comQuemFicaForaDaEscola} />
                <CampoSimNao titulo="Dificuldade financeira" valor={condicoes.dificuldadeFamiliaFinanceira} />
                <CampoSimNao titulo="Dificuldade de moradia" valor={condicoes.dificuldadeFamiliaMoradia} />
                <CampoSimNao titulo="Dificuldade de alimentação" valor={condicoes.dificuldadeFamiliaAlimentacao} />
                <CampoSimNao titulo="Dificuldade de acesso a serviços" valor={condicoes.dificuldadeFamiliaAcessoServicos} />
                <Campo titulo="Outra dificuldade" valor={condicoes.dificuldadeFamiliaOutro} />
                <Campo titulo="Rede de apoio familiar" valor={condicoes.familiaPossuiRedeApoio} />
                <CampoSimNao titulo="Possui matrícula escolar" valor={condicoes.possuiMatriculaEscola} />
                <Campo titulo="Nome da escola" valor={condicoes.nomeEscola} />
                <Campo titulo="Ano/Série" valor={condicoes.anoSerie} />
                <Campo titulo="Turno" valor={condicoes.turno} />
                <CampoSimNao titulo="Frequenta regularmente" valor={condicoes.frequentaEscolaRegularmente} />
                <CampoSimNao titulo="Apresentou faltas frequentes" valor={condicoes.apresentouFaltasFrequentes} />
                <Campo titulo="Motivo das faltas" valor={condicoes.descricaoMotivo} />
                <Campo titulo="Dificuldades de aprendizagem" valor={condicoes.descricaoDificuldadeAprendizagem} />
                <Campo titulo="Problemas de comportamento" valor={condicoes.descricaoProblemaComportamento} />
                <Campo titulo="A escola já acionou os pais?" valor={condicoes.descricaoEscolaJaAcionouPais} />
                <Campo titulo="Relação com colegas e professores" valor={condicoes.relacaoColegasProfessores} />
            </Secao>

            {/* DESENVOLVIMENTO */}
            <Secao titulo="5. Desenvolvimento e comportamento">
                <Campo titulo="Descrição geral" valor={desenvolvimento.descricaoGeral} />
                <CampoSimNao titulo="Expressa sentimentos com facilidade" valor={desenvolvimento.expressaSentimentoComFacilidade} />
                <CampoSimNao titulo="Timidez excessiva" valor={desenvolvimento.timidezExcessiva} />
                <CampoSimNao titulo="Agressividade" valor={desenvolvimento.agressividade} />
                <CampoSimNao titulo="Isolamento" valor={desenvolvimento.isolamento} />
                <CampoSimNao titulo="Agitação" valor={desenvolvimento.agitacao} />
                <CampoSimNao titulo="Ansiedade" valor={desenvolvimento.ansiedade} />
                <Campo titulo="Outros comportamentos" valor={desenvolvimento.apresentaOutros} />
                <Campo titulo="Mudanças recentes" valor={desenvolvimento.possuiMudancasRecentes} />
                <Campo titulo="Reação a regras" valor={desenvolvimento.comoReageRegras} />
                <Campo titulo="Relação com responsáveis" valor={desenvolvimento.relacaoComResponsaveis} />
                <Campo titulo="Momentos em família" valor={desenvolvimento.possuiMomentosFamilia} />
                <Campo titulo="Conflitos frequentes" valor={desenvolvimento.possuiConflitosFrequentes} />
                <CampoSimNao titulo="Situação difícil recente na família" valor={desenvolvimento.familiaPossuiSituacaoRuimRecente} />
                <CampoSimNao titulo="Violência doméstica" valor={desenvolvimento.houveViolenciaDomestica} />
                <CampoSimNao titulo="Negligência" valor={desenvolvimento.houveNegligencia} />
                <CampoSimNao titulo="Trabalho infantil" valor={desenvolvimento.houveTrabalhoInfantil} />
                <CampoSimNao titulo="Uso de álcool ou drogas" valor={desenvolvimento.houveUsoDeDrogasAlcool} />
                <CampoSimNao titulo="Membros reclusos ou egressos" valor={desenvolvimento.houveReclusosEgressosDaPrisao} />
                <Campo titulo="Outras situações de atenção" valor={desenvolvimento.houveOutros} />
                <CampoSimNao titulo="Família acompanhada por serviços" valor={desenvolvimento.familiaFoiAcompanhada} />
                <CampoSimNao titulo="CRAS" valor={desenvolvimento.cras} />
                <CampoSimNao titulo="CREAS" valor={desenvolvimento.creas} />
                <CampoSimNao titulo="Conselho Tutelar" valor={desenvolvimento.conselhoTutelar} />
                <CampoSimNao titulo="Saúde" valor={desenvolvimento.saude} />
                <Campo titulo="Outros serviços" valor={desenvolvimento.acompanhadaOutros} />
                <Campo titulo="Informações importantes" valor={desenvolvimento.informacaoImportante} />
            </Secao>

            {/* EXPECTATIVAS */}
            <Secao titulo="6. Expectativas da família">
                <Campo titulo="Motivo da inscrição" valor={expectativa.porqueDaInscricao} />
                <Campo titulo="Expectativa de desenvolvimento" valor={expectativa.expectativaDeDesenvolvimento} />
                <CampoSimNao titulo="Disponibilidade para reuniões e atividades" valor={expectativa.disponibilidadeReunioesAtividades} />
                <CampoSimNao titulo="Prefere WhatsApp" valor={expectativa.prefereWhatsapp} />
                <CampoSimNao titulo="Prefere ligação" valor={expectativa.prefereLigacao} />
                <CampoSimNao titulo="Prefere recado" valor={expectativa.prefereRecado} />
                <Campo titulo="Dificuldade para participar" valor={expectativa.dificuldadeParaParticipar} />
                <Campo titulo="Possui outra atividade" valor={expectativa.possuiOutraAtividade} />
                <CampoSimNao titulo="ABDA" valor={expectativa.abda} />
                <CampoSimNao titulo="Robótica" valor={expectativa.robotica} />
                <Campo titulo="Outras atividades" valor={expectativa.atividadeOutros} />
                <Campo titulo="Dias da semana" valor={expectativa.diasDaSemana} />
                <Campo titulo="Horário" valor={expectativa.horario} />
                <CampoSimNao titulo="Manter dados atualizados" valor={expectativa.manterDadosAtualizados} />
                <CampoSimNao titulo="Informar ausências e desistência" valor={expectativa.informarAusenciasDesistencia} />
                <CampoSimNao titulo="Participar das atividades propostas" valor={expectativa.participarAtividadesPropostas} />
                <CampoSimNao titulo="Respeitar normas do serviço" valor={expectativa.respeitarNormasServico} />
            </Secao>

            {/* CHECKLIST TÉCNICO */}
            <Secao titulo="7. Checklist técnico de vulnerabilidade">
                <CampoSimNao titulo="Violação de direitos" valor={checklist.violacaoDireitos} />
                <CampoSimNao titulo="Negligência" valor={checklist.negligencia} />
                <CampoSimNao titulo="Violência" valor={checklist.violencia} />
                <CampoSimNao titulo="Abandono" valor={checklist.abandono} />
                <CampoSimNao titulo="Baixa frequência escolar" valor={checklist.baixaFrequenciaEscolar} />
                <CampoSimNao titulo="Vulnerabilidade socioeconômica" valor={checklist.vulnerabilidadeSocioEconomica} />
                <CampoSimNao titulo="Conflitos familiares" valor={checklist.conflitosFamiliares} />
                <CampoSimNao titulo="Sobrecarga do responsável" valor={checklist.sobrecargaResponsavel} />
                <CampoSimNao titulo="Dificuldade de socialização" valor={checklist.dificuldadeSocializacao} />
                <CampoSimNao titulo="Problemas comportamentais" valor={checklist.problemasComportamento} />
                <CampoSimNao titulo="Pouca participação familiar" valor={checklist.poucaParticipacaoFamiliar} />
                <Campo titulo="Classificação técnica" valor={checklist.classificacaoTecnica} />
                <Campo titulo="Encaminhamentos sugeridos" valor={checklist.encaminhamentoSugerido} />
                <Campo titulo="Observação técnica" valor={checklist.observacaoTecnica} />
            </Secao>

        </section>
    )
}

export default VisualizarMatricula
