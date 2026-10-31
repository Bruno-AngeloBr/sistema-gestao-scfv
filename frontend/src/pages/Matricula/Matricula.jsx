
import { useRef, useState } from 'react'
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

    const formularioRef = useRef(null)

    const secoes = [
        { nome: 'Identificação', componente: <Identificacao /> },
        { nome: 'Saúde', componente: <Saude /> },
        { nome: 'Composição Familiar', componente: <ComposicaoFamiliar /> },
        { nome: 'Condições de Vida e Rotina', componente: <CondicoesDeVida /> },
        { nome: 'Desenvolvimento e Comportamento', componente: <Desenvolvimento /> },
        { nome: 'Expectativas', componente: <Expectativas /> },
        { nome: 'Checklist Técnico', componente: <ChecklistTecnico /> }
    ]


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
            const resposta = await requisicaoApi('/api/Matriculas', {
                method: 'POST',
                body: JSON.stringify(payload)
            })

            if (!resposta?.matriculaId) {
                throw new Error(
                    'A API respondeu, mas não retornou o matrículaId esperado.'
                )
            }

            const matriculaId = resposta.matriculaId;
            setMatriculaId(resposta.matriculaId)

            // Salvar os dados da seção Saúde
            await requisicaoApi(`/api/Matriculas/${matriculaId}/saude`, {
                method: 'PUT',
                body: JSON.stringify(payloadSaude)
            });

            await requisicaoApi(`/api/Matriculas/${matriculaId}/composicao-familiar`, {
                    method: 'PUT',
                    body: JSON.stringify(payloadComposicaoFamiliar)
                }
            );

            await requisicaoApi(`/api/Matriculas/${matriculaId}/condicoes-vida-rotina`, {
                    method: 'PUT',
                    body: JSON.stringify(payloadCondicoesVida)
                }
            );

            await requisicaoApi(`/api/Matriculas/${matriculaId}/desenvolvimento-comportamento`, {
                    method: 'PUT',
                    body: JSON.stringify(payloadDesenvolvimento)
                }
            );

            await requisicaoApi(`/api/Matriculas/${matriculaId}/expectativa`, {
                    method: 'PUT',
                    body: JSON.stringify(payloadExpectativa)
                }
            );

            await requisicaoApi(`/api/Matriculas/${matriculaId}/checklist-tecnico`, {
                    method: 'PUT',
                    body: JSON.stringify(payloadChecklist)
                }
            );

            setTipoMensagem('sucesso')
            setMensagem(
                `Matrícula inicial salva com sucesso! Número: ${resposta.matriculaId}.`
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

    return (
        <main className="matricula-container">
            <h1>
                Ficha de Matrícula e Entrevista Psicossocial — SCFV (03–15 anos)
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

                {secaoAtiva === secoes.length - 1 && (
                    <div className="matricula-acoes">
                        <button
                            type="submit"
                            className="matricula-botao-salvar"
                            disabled={salvando}
                    >
                            <span aria-hidden="true">✓</span>
                            {salvando ? 'Salvando...' : 'Salvar matrícula'}
                        </button>
                    </div>
                )}
            </form>
        </main>
    )
}

export default Matricula
