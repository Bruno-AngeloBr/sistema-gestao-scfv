
import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'

import Identificacao from './sections/Identificacao'
import Saude from './sections/Saude'
import ComposicaoFamiliar from './sections/ComposicaoFamiliar'
import CondicoesDeVida from './sections/CondicoesDeVida'
import Desenvolvimento from './sections/Desenvolvimento'
import Expectativas from './sections/Expectativas'
import ChecklistTecnico from './sections/ChecklistTecnico'

import './Matricula.css'

function Matricula() {
    const [secaoAtiva, setSecaoAtiva] = useState(0)
    const [mensagem, setMensagem] = useState('')
    const [tipoMensagem, setTipoMensagem] = useState('')
    const [salvando, setSalvando] = useState(false)
    const [matriculaId, setMatriculaId] = useState(null)
    const [matriculaCarregada, setMatriculaCarregada] = useState(null)
    const [dataNascimento, setDataNascimento] = useState('')

    // Para edição de matrícula
    const { id } = useParams()
    const navigate = useNavigate()

    const modoEdicao = Boolean(id)

    const [carregando, setCarregando] = useState(modoEdicao)

    const formularioRef = useRef(null)

    const secoes = [
        { nome: 'Identificação', componente: <Identificacao dataNascimento={dataNascimento} setDataNascimento={setDataNascimento} /> },
        { nome: 'Saúde', componente: <Saude /> },
        { nome: 'Composição Familiar', componente: <ComposicaoFamiliar /> },
        { nome: 'Condições de Vida e Rotina', componente: <CondicoesDeVida /> },
        { nome: 'Desenvolvimento e Comportamento', componente: <Desenvolvimento /> },
        { nome: 'Expectativas', componente: <Expectativas /> },
        { nome: 'Checklist Técnico', componente: <ChecklistTecnico /> }
    ]

    // Preenchimento de dados para edição
    function preencherFormulario(matricula) {
        const formulario = formularioRef.current
        if (!formulario) return

        // Preenche campos de texto, números e datas.
        const campos = {
            // Identificação
            nomeCompleto: matricula.crianca?.nomeCompleto,
            idade: matricula.crianca?.idade,
            sexo: matricula.crianca?.sexo,
            rgCrianca: matricula.crianca?.rg,
            cpfCrianca: matricula.crianca?.cpf,

            endereco: matricula.identificacao?.endereco,
            bairro: matricula.identificacao?.bairro,
            necessidadeEspecifica: matricula.identificacao?.descricaoNecessidade,
            nomeResponsavel1: matricula.identificacao?.nomeDoResponsavel1,
            parentesco1: matricula.identificacao?.grauParentescoResponsavel1,
            telefone1: matricula.identificacao?.telefoneDoResponsavel1,
            rgResponsavel1: matricula.identificacao?.rgResponsavel1,
            cpfResponsavel1: matricula.identificacao?.cpfResponsavel1,
            profissao1: matricula.identificacao?.profissaoResponsavel1,
            trabalho1: matricula.identificacao?.localDeTrabalhoResponsavel1,
            renda1: matricula.identificacao?.rendaMensalResponsavel1,
            nomeResponsavel2: matricula.identificacao?.nomeDoResponsavel2,
            parentesco2: matricula.identificacao?.grauParentescoResponsavel2,
            telefone2: matricula.identificacao?.telefoneResponsavel2,
            rgResponsavel2: matricula.identificacao?.rgResponsavel2,
            cpfResponsavel2: matricula.identificacao?.cpfResponsavel2,
            profissao2: matricula.identificacao?.profissaoResponsavel2,
            trabalho2: matricula.identificacao?.localDeTrabalhoResponsavel2,
            renda2: matricula.identificacao?.rendaMensalResponsavel2,
            responsavelCuidados: matricula.identificacao?.principalResponsavelDiaADia,
            nis: matricula.identificacao?.numeroNIS,
            valorBeneficios: matricula.identificacao?.valorBeneficio,

            // Saúde
            detalhesAlergia: matricula.saude?.descricaoAlergia,
            detalhesMedicacao: matricula.saude?.descricaoMedicacao,
            detalhesCondicaoSaude: matricula.saude?.descricaoCondicaoSaude,
            detalhesInternacao: matricula.saude?.descricaoInternacao,
            outroAcompanhamento: matricula.saude?.outroAcompanhamento,
            outroDiagnostico: matricula.saude?.outroDiagnostico,
            orientacoesEquipe: matricula.saude?.orientacoesEspecificas,

            // Composição familiar
            organizacaoFamiliar: matricula.composicaoFamiliar?.descricaoOrganizacaoFamilia,
            detalhesRedeApoio: matricula.composicaoFamiliar?.outrasPessoasQueAuxiliam,
            situacoesFamiliares: matricula.composicaoFamiliar?.membrosEmSituacaoDeDificuldade,

            // Condições de vida
            quantidadeComodos: matricula.condicoesVidaRotina?.numeroDeComodos,
            rotinaDiaria: matricula.condicoesVidaRotina?.descricaoRotinaDiaria,
            cuidadorPeriodo: matricula.condicoesVidaRotina?.comQuemFicaForaDaEscola,
            outraDificuldade: matricula.condicoesVidaRotina?.dificuldadeFamiliaOutro,
            redeApoio: matricula.condicoesVidaRotina?.familiaPossuiRedeApoio,
            anoSerie: matricula.condicoesVidaRotina?.anoSerie,
            turnoEscolar: matricula.condicoesVidaRotina?.turno,
            nomeEscola: matricula.condicoesVidaRotina?.nomeEscola,
            motivoFaltas: matricula.condicoesVidaRotina?.descricaoMotivo,
            dificuldadesAprendizagem: matricula.condicoesVidaRotina?.descricaoDificuldadeAprendizagem,
            problemasComportamento: matricula.condicoesVidaRotina?.descricaoProblemaComportamento,
            contatoEscola: matricula.condicoesVidaRotina?.descricaoEscolaJaAcionouPais,
            relacaoEscola: matricula.condicoesVidaRotina?.relacaoColegasProfessores,

            // Desenvolvimento
            descricaoParticipante: matricula.desenvolvimentoComportamento?.descricaoGeral,
            outrosComportamentos: matricula.desenvolvimentoComportamento?.apresentaOutros,
            mudancasComportamento: matricula.desenvolvimentoComportamento?.possuiMudancasRecentes,
            reacaoRegras: matricula.desenvolvimentoComportamento?.comoReageRegras,
            relacaoResponsaveis: matricula.desenvolvimentoComportamento?.relacaoComResponsaveis,
            convivenciaFamiliar: matricula.desenvolvimentoComportamento?.possuiMomentosFamilia,
            conflitosFamiliares: matricula.desenvolvimentoComportamento?.possuiConflitosFrequentes,
            outrasSituacoesAtencao: matricula.desenvolvimentoComportamento?.houveOutros,
            outrosServicosAcompanhamento: matricula.desenvolvimentoComportamento?.acompanhadaOutros,
            informacoesAcolhimento: matricula.desenvolvimentoComportamento?.informacaoImportante,

            // Expectativas
            motivoInscricao: matricula.expectativa?.porqueDaInscricao,
            expectativasServico: matricula.expectativa?.expectativaDeDesenvolvimento,
            dificuldadeParticipacao: matricula.expectativa?.dificuldadeParaParticipar,
            outraInstituicaoDescricao: matricula.expectativa?.atividadeOutros,
            diasOutraAtividade: matricula.expectativa?.diasDaSemana,
            horariosOutraAtividade: matricula.expectativa?.horario,

            // Checklist
            classificacaoTecnica: matricula.checklistTecnico?.classificacaoTecnica,
            encaminhamentosTecnicos: matricula.checklistTecnico?.encaminhamentoSugerido,
            observacaoTecnica: matricula.checklistTecnico?.observacaoTecnica
        }

        Object.entries(campos).forEach(([nome, valor]) => {
            const campo = formulario.elements.namedItem(nome)

            if (campo && valor !== null && valor !== undefined) {
                campo.value = valor
            }
        })

        // Preenche grupos de radio.
        const radios = {
            sexo: matricula.crianca?.sexo,

            possuiAlergia: matricula.saude?.possuiAlergia ? 'sim' : 'nao',
            usaMedicacao: matricula.saude?.usaMedicacaoContinua ? 'sim' : 'nao',
            possuiCondicaoSaude: matricula.saude?.possuiCondicaoSaude ? 'sim' : 'nao',
            teveInternacao: matricula.saude?.teveInternacao ? 'sim' : 'nao',

            tipoMoradia: matricula.condicoesVidaRotina?.tipoMoradiaPropria
                ? 'propria'
                : matricula.condicoesVidaRotina?.tipoMoradiaAlugada
                    ? 'alugada'
                    : matricula.condicoesVidaRotina?.tipoMoradiaCedida
                        ? 'cedida'
                        : '',

            matriculadoEscola: matricula.condicoesVidaRotina?.possuiMatriculaEscola ? 'sim' : 'nao',
            frequenciaRegular: matricula.condicoesVidaRotina?.frequentaEscolaRegularmente ? 'sim' : 'nao',
            faltasFrequentes: matricula.condicoesVidaRotina?.apresentouFaltasFrequentes ? 'sim' : 'nao',

            expressaSentimentos: matricula.desenvolvimentoComportamento?.expressaSentimentoComFacilidade ? 'sim' : 'nao',
            situacaoDificil: matricula.desenvolvimentoComportamento?.familiaPossuiSituacaoRuimRecente ? 'sim' : 'nao',

            disponibilidadeParticipacao: matricula.expectativa?.disponibilidadeReunioesAtividades ? 'sim' : 'nao',
            participaOutraAtividade: matricula.expectativa?.possuiOutraAtividade
        }

        Object.entries(radios).forEach(([nome, valor]) => {
            if (valor === null || valor === undefined || valor === '') return

            const opcoes = formulario.querySelectorAll(
                `input[type="radio"][name="${nome}"]`
            )

            opcoes.forEach(opcao => {
                opcao.checked = opcao.value === String(valor)
            })
        })

        // Preenche grupos de checkboxes.
        const grupos = {
            beneficios: [
                matricula.identificacao?.bolsaFamilia ? 'bolsa-familia' : null,
                matricula.identificacao?.bpc ? 'bpc' : null,
                matricula.identificacao?.auxilioBrasil ? 'auxilio-brasil' : null,
                matricula.identificacao?.outros ? 'outros' : null
            ],

            acompanhamentos: [
                matricula.saude?.acompanhamentoPsicologo ? 'psicologo' : null,
                matricula.saude?.acompanhamentoPsiquiatra ? 'psiquiatra' : null,
                matricula.saude?.acompanhamentoNeurologista ? 'neurologista' : null,
                matricula.saude?.outroAcompanhamento ? 'outro' : null
            ],

            diagnosticos: [
                matricula.saude?.tdah ? 'tdah' : null,
                matricula.saude?.tea ? 'tea' : null,
                matricula.saude?.di ? 'di' : null,
                matricula.saude?.toc ? 'toc' : null,
                matricula.saude?.outroDiagnostico ? 'outro' : null
            ],

            dificuldadesFamilia: [
                matricula.condicoesVidaRotina?.dificuldadeFamiliaFinanceira ? 'financeira' : null,
                matricula.condicoesVidaRotina?.dificuldadeFamiliaMoradia ? 'moradia' : null,
                matricula.condicoesVidaRotina?.dificuldadeFamiliaAlimentacao ? 'alimentacao' : null,
                matricula.condicoesVidaRotina?.dificuldadeFamiliaAcessoServicos ? 'acesso-servicos' : null,
                matricula.condicoesVidaRotina?.dificuldadeFamiliaOutro ? 'outros' : null
            ],

            comportamentos: [
                matricula.desenvolvimentoComportamento?.timidezExcessiva ? 'timidez' : null,
                matricula.desenvolvimentoComportamento?.agressividade ? 'agressividade' : null,
                matricula.desenvolvimentoComportamento?.isolamento ? 'isolamento' : null,
                matricula.desenvolvimentoComportamento?.agitacao ? 'agitacao' : null,
                matricula.desenvolvimentoComportamento?.ansiedade ? 'ansiedade' : null,
                matricula.desenvolvimentoComportamento?.apresentaOutros ? 'outros' : null
            ],

            situacoesAtencao: [
                matricula.desenvolvimentoComportamento?.houveViolenciaDomestica ? 'violencia-domestica' : null,
                matricula.desenvolvimentoComportamento?.houveNegligencia ? 'negligencia' : null,
                matricula.desenvolvimentoComportamento?.houveTrabalhoInfantil ? 'trabalho-infantil' : null,
                matricula.desenvolvimentoComportamento?.houveSeparacoesConflituosas ? 'separacoes-conflituosas' : null,
                matricula.desenvolvimentoComportamento?.houveUsoDeDrogasAlcool ? 'alcool-drogas' : null,
                matricula.desenvolvimentoComportamento?.houveReclusosEgressosDaPrisao ? 'membros-reclusos' : null,
                matricula.desenvolvimentoComportamento?.houveOutros ? 'outros' : null
            ],

            servicosAcompanhamento: [
                matricula.desenvolvimentoComportamento?.cras ? 'cras' : null,
                matricula.desenvolvimentoComportamento?.creas ? 'creas' : null,
                matricula.desenvolvimentoComportamento?.conselhoTutelar ? 'conselho-tutelar' : null,
                matricula.desenvolvimentoComportamento?.saude ? 'saude' : null,
                matricula.desenvolvimentoComportamento?.acompanhadaOutros ? 'outros' : null
            ],

            outraInstituicao: [
                matricula.expectativa?.abda ? 'abda' : null,
                matricula.expectativa?.robotica ? 'robotica' : null,
                matricula.expectativa?.atividadeOutros ? 'outros' : null
            ],

            preferenciaContato: [
                matricula.expectativa?.prefereWhatsapp ? 'whatsapp' : null,
                matricula.expectativa?.prefereLigacao ? 'ligacao' : null,
                matricula.expectativa?.prefereRecado ? 'recado' : null
            ],

            compromissos: [
                matricula.expectativa?.manterDadosAtualizados ? 'dados-atualizados' : null,
                matricula.expectativa?.informarAusenciasDesistencia ? 'informar-ausencias' : null,
                matricula.expectativa?.participarAtividadesPropostas ? 'participar-atividades' : null,
                matricula.expectativa?.respeitarNormasServico ? 'respeitar-normas' : null
            ],

            checklistTecnico: [
                matricula.checklistTecnico?.violacaoDireitos ? 'violacao_direitos' : null,
                matricula.checklistTecnico?.negligencia ? 'negligencia' : null,
                matricula.checklistTecnico?.violencia ? 'violencia' : null,
                matricula.checklistTecnico?.abandono ? 'abandono' : null,
                matricula.checklistTecnico?.baixaFrequenciaEscolar ? 'baixa_frequencia' : null,
                matricula.checklistTecnico?.vulnerabilidadeSocioeconomica ? 'vulnerabilidade' : null,
                matricula.checklistTecnico?.conflitosFamiliares ? 'conflitos_familiares' : null,
                matricula.checklistTecnico?.sobrecargaResponsavel ? 'sobrecarga_responsavel' : null,
                matricula.checklistTecnico?.dificuldadeSocializacao ? 'dificuldade_socializacao' : null,
                matricula.checklistTecnico?.problemasComportamento ? 'problemas_comportamentais' : null,
                matricula.checklistTecnico?.poucaParticipacaoFamiliar ? 'pouca_participacao' : null
            ]
        }

        Object.entries(grupos).forEach(([nome, valores]) => {
            const selecionados = valores.filter(Boolean)

            formulario.querySelectorAll(
                `input[type="checkbox"][name="${nome}"]`
            ).forEach(opcao => {
                opcao.checked = selecionados.includes(opcao.value)
            })
        })

        // Preenche as cinco linhas de familiares.
        const familiares = matricula.composicaoFamiliar?.familiares ?? []

        familiares.slice(0, 5).forEach((familiar, indice) => {
            const numero = indice + 1

            const dadosFamiliar = {
                [`moradorNome${numero}`]: familiar.nome,
                [`moradorVinculo${numero}`]: familiar.vinculo,
                [`moradorIdade${numero}`]: familiar.idade,
                [`moradorEscolaridade${numero}`]: familiar.escolaridade
            }

            Object.entries(dadosFamiliar).forEach(([nome, valor]) => {
                const campo = formulario.elements.namedItem(nome)
                if (campo && valor !== null && valor !== undefined) {
                    campo.value = valor
                }
            })
        })
    }

    useEffect(() => {
        if (!modoEdicao) return

        async function carregarMatricula() {
            try {
                const matricula = await requisicaoApi(`/api/Matriculas/${id}`)

                if (!matricula) {
                    throw new Error('Matrícula não encontrada.')
                }

                setMatriculaCarregada(matricula)
                setDataNascimento(matricula.crianca?.dataNascimento?.substring(0, 10) || '')
                setMatriculaId(Number(id))
            } catch (erro) {
                setTipoMensagem('erro')
                setMensagem(erro.message || 'Não foi possível carregar a matrícula.')
            } finally {
                setCarregando(false)
            }
        }

        carregarMatricula()
    }, [id])

    useEffect(() => {
        if (!carregando && matriculaCarregada) {
            preencherFormulario(matriculaCarregada)
        }
    }, [carregando, matriculaCarregada])

    function trocarSecao(indice) {
        setSecaoAtiva(indice)
        setMensagem('')
        setTipoMensagem('')
    }

    
    async function salvarMatricula(event) {
        event.preventDefault()

        const formulario = formularioRef.current

        if (!formulario || salvando) return

        // 1. Validar campos obrigatórios de todas as abas
        const camposObrigatorios = Array.from(
            formulario.querySelectorAll('[required]')
        )

        const camposVazios = camposObrigatorios.filter((campo) => {
            if (campo.disabled) return false

            if (campo.type === 'checkbox') {
                return !campo.checked
            }

            if (campo.type === 'radio') {
                const grupo = Array.from(
                    formulario.querySelectorAll('input[type="radio"]')
                ).filter((opcao) => opcao.name === campo.name)

                return !grupo.some((opcao) => opcao.checked)
            }

            return !String(campo.value ?? '').trim()
        })

        if (camposVazios.length > 0) {
            camposVazios.forEach((campo) => {
                if (campo.type === 'radio') {
                    campo.closest('.saude-pergunta')?.classList.add('campo-invalido')
                } else {
                    campo.classList.add('campo-invalido')
                }
            })

            const primeiroCampo = camposVazios[0]

            const secoesDOM = Array.from(
                formulario.querySelectorAll('.matricula-secao')
            )

            const indiceSecao = secoesDOM.findIndex((secao) =>
                secao.contains(primeiroCampo)
            )

            if (indiceSecao !== -1) {
                setSecaoAtiva(indiceSecao)
            }

            const nomesCampos = [
                ...new Set(
                    camposVazios.map((campo) => {
                        const texto = campo.labels?.[0]?.innerText

                        return (
                            texto?.replace(/\s+/g, ' ').trim() ||
                            campo.name ||
                            'Campo obrigatório'
                        )
                    })
                )
            ]

            setTipoMensagem('erro')
            setMensagem(
                `Preencha os campos obrigatórios: ${nomesCampos.join(', ')}.`
            )

            return
        }

        // 2. Ler os valores do formulário
        const dados = new FormData(formulario)

        const texto = (nome) =>
            String(dados.get(nome) ?? '').trim()

        const numero = (nome) => {
            const valor = texto(nome)
            return valor === '' ? 0 : Number(valor)
        }

        const numeroOpcional = (nome) => {
            const valor = texto(nome)
            return valor === '' ? null : Number(valor)
        }

        // 3. Converter os benefícios selecionados
        const beneficios = dados.getAll('beneficios')

        // 4. Montar o objeto esperado pela API
        const payload = {
            crianca: {
                nomeCompleto: texto('nomeCompleto'),
                dataNascimento: texto('dataNascimento'),
                sexo: texto('sexo') || null,
                rg: texto('rgCrianca') || null,
                cpf: texto('cpfCrianca') || null
            },

            identificacao: {
                endereco: texto('endereco'),
                bairro: texto('bairro'),

                // O backend agora recebe somente a descrição textual.
                descricaoNecessidade:
                    texto('necessidadeEspecifica') || null,

                nomeDoResponsavel1: texto('nomeResponsavel1'),
                grauParentescoResponsavel1: texto('parentesco1'),
                telefoneDoResponsavel1: texto('telefone1'),
                rgResponsavel1: texto('rgResponsavel1'),
                cpfResponsavel1: texto('cpfResponsavel1'),
                profissaoResponsavel1: texto('profissao1'),
                localDeTrabalhoResponsavel1: texto('trabalho1'),
                rendaMensalResponsavel1: numero('renda1'),

                nomeDoResponsavel2: texto('nomeResponsavel2') || null,
                grauParentescoResponsavel2: texto('parentesco2') || null,
                telefoneDoResponsavel2: texto('telefone2') || null,
                rgResponsavel2: texto('rgResponsavel2') || null,
                cpfResponsavel2: texto('cpfResponsavel2') || null,
                profissaoResponsavel2: texto('profissao2') || null,
                localDeTrabalhoResponsavel2: texto('trabalho2') || null,
                rendaMensalResponsavel2: numeroOpcional('renda2'),

                principalResponsavelDiaADia: texto('responsavelCuidados'),
                numeroNIS: Number(texto('nis')),

                recebeBeneficios: beneficios.length > 0,
                bolsaFamilia: beneficios.includes('bolsa-familia'),
                bpc: beneficios.includes('bpc'),
                auxilioBrasil: beneficios.includes('auxilio-brasil'),
                outros: beneficios.includes('outros'),

                valorBeneficio: numeroOpcional('valorBeneficios') ?? 0
            }
        }

        // 5. Conferir os campos numéricos antes de enviar
        const valoresNumericos = [
            payload.identificacao.rendaMensalResponsavel1,
            payload.identificacao.rendaMensalResponsavel2,
            payload.identificacao.valorBeneficio
        ].filter((valor) => valor !== null)

        if (
            !Number.isSafeInteger(payload.identificacao.numeroNIS) ||
            payload.identificacao.numeroNIS < 0 ||
            valoresNumericos.some(
                (valor) => !Number.isFinite(valor) || valor < 0
            )
        ) {
            setTipoMensagem('erro')
            setMensagem('Confira o NIS, as rendas e o valor dos benefícios.')
            return
        }

        // Saúde

        const textoSaude = (nome) =>
        String(dados.get(nome) ?? '').trim();

        const acompanhamentos = dados.getAll('acompanhamentos');
        const diagnosticos = dados.getAll('diagnosticos');

        const payloadSaude = {
            possuiAlergia: textoSaude('possuiAlergia') === 'sim',
            descricaoAlergia: textoSaude('detalhesAlergia') || null,

            usaMedicacaoContinua: textoSaude('usaMedicacao') === 'sim',
            descricaoMedicacao: textoSaude('detalhesMedicacao') || null,

            possuiCondicaoSaude: textoSaude('possuiCondicaoSaude') === 'sim',
            descricaoCondicaoSaude: textoSaude('detalhesCondicaoSaude') || null,

            teveInternacao: textoSaude('teveInternacao') === 'sim',
            descricaoInternacao: textoSaude('detalhesInternacao') || null,

            acompanhamentoPsicologo: acompanhamentos.includes('psicologo'),
            acompanhamentoPsiquiatra: acompanhamentos.includes('psiquiatra'),
            acompanhamentoNeurologista: acompanhamentos.includes('neurologista'),
            outroAcompanhamento: textoSaude('outroAcompanhamento') || null,

            possuiLaudoDiagnostico: diagnosticos.length > 0,
            tdah: diagnosticos.includes('tdah'),
            tea: diagnosticos.includes('tea'),
            di: diagnosticos.includes('di'),
            toc: diagnosticos.includes('toc'),
            outroDiagnostico: textoSaude('outroDiagnostico') || null,

            orientacoesEspecificas: textoSaude('orientacoesEquipe') || null
        };

        // Composicao familiar
        const textoFamiliar = (nome) =>
            String(dados.get(nome) ?? '').trim();

        const familiares = [1, 2, 3, 4, 5]
            .map((numero) => {
                const nome = textoFamiliar(`moradorNome${numero}`);
                const vinculo = textoFamiliar(`moradorVinculo${numero}`);
                const idadeTexto = textoFamiliar(`moradorIdade${numero}`);
                const escolaridade = textoFamiliar(`moradorEscolaridade${numero}`);

                // Ignora linhas totalmente vazias.
                if (!nome && !vinculo && !idadeTexto && !escolaridade) {
                    return null;
                }

                return {
                    nome,
                    vinculo,
                    idade: idadeTexto ? Number(idadeTexto) : 0,
                    escolaridade: escolaridade || null
                };
            })
            .filter((familiar) => familiar !== null);

        const payloadComposicaoFamiliar = {
            descricaoOrganizacaoFamilia:
                textoFamiliar('organizacaoFamiliar') || null,

            outrasPessoasQueAuxiliam:
                textoFamiliar('detalhesRedeApoio') || null,

            membrosEmSituacaoDeDificuldade:
                textoFamiliar('situacoesFamiliares') || null,

            familiares
        };

        // Condicoes Vida e Rotina       
        const textoCondicoes = (nome) =>
            String(dados.get(nome) ?? '').trim();

        const dificuldades = dados.getAll('dificuldadesFamilia');

        const payloadCondicoesVida = {
            tipoMoradiaPropria:
                textoCondicoes('tipoMoradia') === 'propria',

            tipoMoradiaAlugada:
                textoCondicoes('tipoMoradia') === 'alugada',

            tipoMoradiaCedida:
                textoCondicoes('tipoMoradia') === 'cedida',

            numeroDeComodos:
                Number(textoCondicoes('quantidadeComodos')) || 0,

            descricaoRotinaDiaria:
                textoCondicoes('rotinaDiaria') || null,

            comQuemFicaForaDaEscola:
                textoCondicoes('cuidadorPeriodo') || null,

            dificuldadeFamiliaFinanceira:
                dificuldades.includes('financeira'),

            dificuldadeFamiliaMoradia:
                dificuldades.includes('moradia'),

            dificuldadeFamiliaAlimentacao:
                dificuldades.includes('alimentacao'),

            dificuldadeFamiliaAcessoServicos:
                dificuldades.includes('acesso-servicos'),

            dificuldadeFamiliaOutro:
                dificuldades.includes('outros')
                    ? textoCondicoes('outraDificuldade') || 'Outros'
                    : null,

            familiaPossuiRedeApoio:
                textoCondicoes('redeApoio') || null,

            possuiMatriculaEscola:
                textoCondicoes('matriculadoEscola') === 'sim',

            nomeEscola: textoCondicoes('nomeEscola') || null,

            anoSerie:
                textoCondicoes('anoSerie') || null,

            turno:
                textoCondicoes('turnoEscolar') || null,

            frequentaEscolaRegularmente:
                textoCondicoes('frequenciaRegular') === 'sim',

            apresentouFaltasFrequentes:
                textoCondicoes('faltasFrequentes') === 'sim',

            descricaoMotivo:
                textoCondicoes('motivoFaltas') || null,

            descricaoDificuldadeAprendizagem:
                textoCondicoes('dificuldadesAprendizagem') || null,

            descricaoProblemaComportamento:
                textoCondicoes('problemasComportamento') || null,

            descricaoEscolaJaAcionouPais:
                textoCondicoes('contatoEscola') || null,

            relacaoColegasProfessores:
                textoCondicoes('relacaoEscola') || null
        };

        // Desenvolvimento e Comportamento
        const textoDesenvolvimento = (nome) =>
            String(dados.get(nome) ?? '').trim();

        const comportamentos = dados.getAll('comportamentos');
        const situacoesAtencao = dados.getAll('situacoesAtencao');
        const servicosAcompanhamento = dados.getAll('servicosAcompanhamento');

        const payloadDesenvolvimento = {
            descricaoGeral:
                textoDesenvolvimento('descricaoParticipante') || null,

            expressaSentimentoComFacilidade:
                textoDesenvolvimento('expressaSentimentos') === 'sim',

            timidezExcessiva: comportamentos.includes('timidez'),
            agressividade: comportamentos.includes('agressividade'),
            isolamento: comportamentos.includes('isolamento'),
            agitacao: comportamentos.includes('agitacao'),
            ansiedade: comportamentos.includes('ansiedade'),

            apresentaOutros: comportamentos.includes('outros')
                ? textoDesenvolvimento('outrosComportamentos') || 'Outros'
                : null,

            possuiMudancasRecentes:
                textoDesenvolvimento('mudancasComportamento') || null,

            comoReageRegras:
                textoDesenvolvimento('reacaoRegras') || null,

            relacaoComResponsaveis:
                textoDesenvolvimento('relacaoResponsaveis') || null,

            possuiMomentosFamilia:
                textoDesenvolvimento('convivenciaFamiliar') || null,

            possuiConflitosFrequentes:
                textoDesenvolvimento('conflitosFamiliares') || null,

            familiaPossuiSituacaoRuimRecente:
                textoDesenvolvimento('situacaoDificil') === 'sim',

            houveViolenciaDomestica:
                situacoesAtencao.includes('violencia-domestica'),

            houveNegligencia:
                situacoesAtencao.includes('negligencia'),

            houveTrabalhoInfantil:
                situacoesAtencao.includes('trabalho-infantil'),

            houveSeparacoesConflituosas:
                situacoesAtencao.includes('separacoes-conflituosas'),

            houveUsoDeDrogasAlcool:
                situacoesAtencao.includes('alcool-drogas'), 

            houveReclusosEgressosDaPrisao:
                situacoesAtencao.includes('membros-reclusos'),

            houveOutros: situacoesAtencao.includes('outros')
                ? textoDesenvolvimento('outrasSituacoesAtencao') || 'Outros'
                : null,

            familiaFoiAcompanhada: servicosAcompanhamento.length > 0,

            cras: servicosAcompanhamento.includes('cras'),
            creas: servicosAcompanhamento.includes('creas'),

            conselhoTutelar:
                servicosAcompanhamento.includes('conselho-tutelar'),

            saude: servicosAcompanhamento.includes('saude'),

            acompanhadaOutros: servicosAcompanhamento.includes('outros')
                ? textoDesenvolvimento('outrosServicosAcompanhamento') || 'Outros'
                : null,

            informacaoImportante:
                textoDesenvolvimento('informacoesAcolhimento') || null
        };

        // Expectativa
        const textoExpectativa = (nome) =>
            String(dados.get(nome) ?? '').trim();

        const preferenciasContato = dados.getAll('preferenciaContato');
        const outrasInstituicoes = dados.getAll('outraInstituicao');
        const compromissos = dados.getAll('compromissos');

        const payloadExpectativa = {
            porqueDaInscricao:
                textoExpectativa('motivoInscricao'),

            expectativaDeDesenvolvimento:
                textoExpectativa('expectativasServico'),

            disponibilidadeReunioesAtividades:
                textoExpectativa('disponibilidadeParticipacao') === 'sim',

            prefereWhatsapp:
                preferenciasContato.includes('whatsapp'),

            prefereLigacao:
                preferenciasContato.includes('ligacao'),

            prefereRecado:
                preferenciasContato.includes('recado'),

            dificuldadeParaParticipar:
                textoExpectativa('dificuldadeParticipacao'),

            possuiOutraAtividade:
                textoExpectativa('participaOutraAtividade'),

            abda:
                outrasInstituicoes.includes('abda'),

            robotica:
                outrasInstituicoes.includes('robotica'),

            atividadeOutros:
                outrasInstituicoes.includes('outros')
                    ? textoExpectativa('outraInstituicaoDescricao') || null
                    : null,

            diasDaSemana:
                textoExpectativa('diasOutraAtividade'),

            horario:
                textoExpectativa('horariosOutraAtividade'),

            manterDadosAtualizados:
                compromissos.includes('dados-atualizados'),

            informarAusenciasDesistencia:
                compromissos.includes('informar-ausencias'),

            participarAtividadesPropostas:
                compromissos.includes('participar-atividades'),

            respeitarNormasServico:
                compromissos.includes('respeitar-normas')
        };

        // Checklist Tecnico
        const textoChecklist = (nome) =>
            String(dados.get(nome) ?? '').trim();

        const itensChecklist = dados.getAll('checklistTecnico');

        const payloadChecklist = {
            violacaoDireitos:
                itensChecklist.includes('violacao_direitos'),

            negligencia:
                itensChecklist.includes('negligencia'),

            violencia:
                itensChecklist.includes('violencia'),

            abandono:
                itensChecklist.includes('abandono'),

            baixaFrequenciaEscolar:
                itensChecklist.includes('baixa_frequencia'),

            vulnerabilidadeSocioeconomica:
                itensChecklist.includes('vulnerabilidade'),

            conflitosFamiliares:
                itensChecklist.includes('conflitos_familiares'),

            sobrecargaResponsavel:
                itensChecklist.includes('sobrecarga_responsavel'),

            dificuldadeSocializacao:
                itensChecklist.includes('dificuldade_socializacao'),

            problemasComportamento:
                itensChecklist.includes('problemas_comportamentais'),

            poucaParticipacaoFamiliar:
                itensChecklist.includes('pouca_participacao'),

            classificacaoTecnica:
                textoChecklist('classificacaoTecnica'),

            encaminhamentoSugerido:
                textoChecklist('encaminhamentosTecnicos'),

            observacaoTecnica:
                textoChecklist('observacaoTecnica')
        };

        // 6. Enviar para o backend
        setSalvando(true)
        setMensagem('')
        setTipoMensagem('')

        try {
            let idMatricula

            if (modoEdicao) {
                // Atualiza criança e identificação da matrícula existente.
                await requisicaoApi(`/api/Matriculas/${id}`, {
                    method: 'PUT',
                    body: JSON.stringify(payload)
                })

                idMatricula = Number(id)
            } else {
                // Cria uma nova matrícula.
                const resposta = await requisicaoApi('/api/Matriculas', {
                    method: 'POST',
                    body: JSON.stringify(payload)
                })

                if (!resposta?.matriculaId) {
                    throw new Error(
                        'A API respondeu, mas não retornou o matriculaId esperado.'
                    )
                }

                idMatricula = resposta.matriculaId
            }

            setMatriculaId(idMatricula)

            // Atualiza Saúde.
            await requisicaoApi(`/api/Matriculas/${idMatricula}/saude`, {
                method: 'PUT',
                body: JSON.stringify(payloadSaude)
            })

            // Atualiza Composição Familiar.
            await requisicaoApi(`/api/Matriculas/${idMatricula}/composicao-familiar`, {
                method: 'PUT',
                body: JSON.stringify(payloadComposicaoFamiliar)
            })

            // Atualiza Condições de Vida e Rotina.
            await requisicaoApi(`/api/Matriculas/${idMatricula}/condicoes-vida-rotina`, {
                method: 'PUT',
                body: JSON.stringify(payloadCondicoesVida)
            })

            // Atualiza Desenvolvimento e Comportamento.
            await requisicaoApi(`/api/Matriculas/${idMatricula}/desenvolvimento-comportamento`, {
                method: 'PUT',
                body: JSON.stringify(payloadDesenvolvimento)
            })

            // Atualiza Expectativas.
            await requisicaoApi(`/api/Matriculas/${idMatricula}/expectativa`, {
                method: 'PUT',
                body: JSON.stringify(payloadExpectativa)
            })

            // Atualiza Checklist Técnico.
            await requisicaoApi(`/api/Matriculas/${idMatricula}/checklist-tecnico`, {
                method: 'PUT',
                body: JSON.stringify(payloadChecklist)
            })

            setTipoMensagem('sucesso')
            setMensagem(
                modoEdicao
                    ? `Matrícula ${idMatricula} atualizada com sucesso!`
                    : `Matrícula criada com sucesso! Número: ${idMatricula}.`
            )

        } catch (erro) {
            setTipoMensagem('erro')
            setMensagem(
                erro.message || 'Não foi possível salvar a matrícula.'
            )
        } finally {
            setSalvando(false)
        }
    }

    useEffect(() => {
        const formulario = formularioRef.current
        if (!formulario) return

        function validarCampo(event) {
            const campo = event.target

            if (campo.matches('input[type="radio"]')) {
                const grupo = Array.from(
                    formulario.querySelectorAll('input[type="radio"]')
                ).filter((opcao) => opcao.name === campo.name)

                if (grupo.some((opcao) => opcao.checked)) {
                    campo.closest('.saude-pergunta')
                        ?.classList.remove('campo-invalido')
                }

                return
            }

            if (
                campo.matches('[required]') &&
                String(campo.value ?? '').trim()
            ) {
                campo.classList.remove('campo-invalido')
            }
        }

        formulario.addEventListener('input', validarCampo)
        formulario.addEventListener('change', validarCampo)

        return () => {
            formulario.removeEventListener('input', validarCampo)
            formulario.removeEventListener('change', validarCampo)
        }
    }, [])

    if (carregando) {
        return (
            <main className="matricula-container">
                <p>Carregando ficha de matrícula...</p>
            </main>
        )
    }

    return (
        <main className="matricula-container">
            <h1>
                {modoEdicao
                    ? `Editar Matrícula Nº ${id}`
                    : 'Ficha de Matrícula e Entrevista Psicossocial — SCFV (03–15 anos)'}
            </h1>

            <p className="matricula-subtitulo">
                Serviço de Convivência e Fortalecimento de Vínculos (SCFV)
            </p>

            <nav
                className="matricula-abas"
                aria-label="Seções da ficha de matrícula"
            >
                {secoes.map((secao, indice) => (
                    <button
                        key={secao.nome}
                        type="button"
                        className={
                            secaoAtiva === indice
                                ? 'matricula-aba ativa'
                                : 'matricula-aba'
                        }
                        onClick={() => trocarSecao(indice)}
                        aria-current={
                            secaoAtiva === indice ? 'step' : undefined
                        }
                    >
                        {secao.nome}
                    </button>
                ))}
            </nav>

            <form
                ref={formularioRef}
                onSubmit={salvarMatricula}
                noValidate
            >
                <div className="matricula-conteudo">
                    {secoes.map((secao, indice) => (
                        <div
                            key={secao.nome}
                            className="matricula-secao"
                            hidden={secaoAtiva !== indice}
                        >
                            {secao.componente}
                        </div>
                    ))}
                </div>

                {mensagem && (
                    <div
                        className={`matricula-mensagem ${tipoMensagem}`}
                        role="status"
                        aria-live="polite"
                    >
                        {mensagem}
                    </div>
                )}

                {tipoMensagem === 'sucesso' && (
                    <div className="matricula-acoes">
                        <button
                            type="button"
                            className="matricula-botao-salvar"
                            onClick={() => {
                                console.log('ID da matrícula:', matriculaId)
                                navigate(`/alunos/${matriculaId}`)
                            }}
                        >
                            Voltar para a ficha
                        </button>
                    </div>
                )}

                {secaoAtiva === secoes.length - 1 && (
                    <div className="matricula-acoes">
                        <button
                            type="submit"
                            className="matricula-botao-salvar"
                            disabled={salvando}
                    >
                            <span aria-hidden="true">✓</span>
                            {salvando ? 'Salvando...' 
                            : modoEdicao
                                ? 'Atualizar matrícula'
                                : 'Salvar matrícula'}
                        </button>
                    </div>
                )}
            </form>
        </main>
    )
}

export default Matricula
