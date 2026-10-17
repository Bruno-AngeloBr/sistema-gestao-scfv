using APIWeb_SCFV.Context;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using APIWeb_SCFV.Models.DTOs;
using APIWeb_SCFV.Models.DTOs.Matriculas;
using APIWeb_SCFV.Models.Matriculas;
using APIWeb_SCFV.Models.Enums;
using Microsoft.EntityFrameworkCore;

namespace APIWeb_SCFV.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MatriculasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MatriculasController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> CriarMatriculaInicial([FromBody] CriarMatriculaInicialDTO dto)
        {
            if (dto.Crianca == null || dto.Identificacao == null)
            {
                return BadRequest(new
                {
                    mensagem = "Os dados da criança e da identificação são obrigatórios."
                });
            }

            if (string.IsNullOrWhiteSpace(dto.Crianca.NomeCompleto))
            {
                return BadRequest(new
                {
                    mensagem = "O nome completo da criança é obrigatório."
                });
            }

            var dataNascimento = dto.Crianca.DataNascimento.Date;

            if (dataNascimento == default || dataNascimento > DateTime.Today)
            {
                return BadRequest(new
                {
                    mensagem = "Informe uma data de nascimento válida."
                });
            }

            var hoje = DateTime.Today;

            var idade = hoje.Year - dataNascimento.Year;

            if (dataNascimento.Date > hoje.AddYears(-idade))
            {
                idade--;
            }

            var crianca = new Crianca
            {
                NomeCompleto = dto.Crianca.NomeCompleto.Trim(),
                DataNascimento = dataNascimento,
                Idade = idade,
                Sexo = dto.Crianca.Sexo,
                RG = dto.Crianca.RG,
                CPF = dto.Crianca.CPF
            };

            var identificacao = new Identificacao
            {
                Endereco = dto.Identificacao.Endereco,
                Bairro = dto.Identificacao.Bairro,
                PossuiNecessidade = dto.Identificacao.PossuiNecessidade,
                DescricaoNecessidade = dto.Identificacao.DescricaoNecessidade,

                NomeDoResponsavel1 = dto.Identificacao.NomeDoResponsavel1,
                GrauParentescoResponsavel1 = dto.Identificacao.GrauParentescoResponsavel1,
                TelefoneDoResponsavel1 = dto.Identificacao.TelefoneDoResponsavel1,
                RGResponsavel1 = dto.Identificacao.RGResponsavel1,
                CPFResponsavel1 = dto.Identificacao.CPFResponsavel1,
                ProfissaoResponsavel1 = dto.Identificacao.ProfissaoResponsavel1,
                LocalDeTrabalhoResponsavel1 = dto.Identificacao.LocalDeTrabalhoResponsavel1,
                RendaMensalResponsavel1 = dto.Identificacao.RendaMensalResponsavel1,

                NomeDoResponsavel2 = dto.Identificacao.NomeDoResponsavel2,
                GrauParentescoResponsavel2 = dto.Identificacao.GrauParentescoResponsavel2,
                TelefoneDoResponsavel2 = dto.Identificacao.TelefoneDoResponsavel2,
                RGResponsavel2 = dto.Identificacao.RGResponsavel2,
                CPFResponsavel2 = dto.Identificacao.CPFResponsavel2,
                ProfissaoResponsavel2 = dto.Identificacao.ProfissaoResponsavel2,
                LocalDeTrabalhoResponsavel2 = dto.Identificacao.LocalDeTrabalhoResponsavel2,
                RendaMensalResponsavel2 = dto.Identificacao.RendaMensalResponsavel2,

                PrincipalResponsavelDiaADia = dto.Identificacao.PrincipalResponsavelDiaADia,
                NumeroNIS = dto.Identificacao.NumeroNIS,
                RecebeBeneficios = dto.Identificacao.RecebeBeneficios,
                BolsaFamilia = dto.Identificacao.BolsaFamilia,
                BPC = dto.Identificacao.BPC,
                AuxilioBrasil = dto.Identificacao.AuxilioBrasil,
                Outros = dto.Identificacao.Outros,
                ValorBeneficio = dto.Identificacao.ValorBeneficio
            };

            var matricula = new Matricula
            {
                Crianca = crianca,
                DataMatricula = hoje,
                Status = StatusMatricula.Ativa,
                TurmaId = null,
                Identificacao = identificacao
            };

            crianca.Matricula = matricula;
            identificacao.Matricula = matricula;

            _context.Matriculas.Add(matricula);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
            nameof(ObterMatriculaPorId),
            new { id = matricula.MatriculaId },
            new
            {
                mensagem = "Matrícula inicial criada com sucesso.",
                matriculaId = matricula.MatriculaId,
                criancaId = crianca.CriancaId
            });
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> ObterMatriculaPorId(int id)
        {
            var matricula = await _context.Matriculas
                .AsNoTracking()
                .Where(m => m.MatriculaId == id)
                .Select(m => new
                {
                    m.MatriculaId,
                    m.CriancaId,
                    m.DataMatricula,
                    m.Status,
                    m.TurmaId
                })
                .FirstOrDefaultAsync();

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });
            }

            return Ok(matricula);
        }

        [HttpPut("{id}/saude")]
        public async Task<IActionResult> SalvarSaude(int id, [FromBody] SalvarSaudeDTO dto)
        {
            var matricula = await _context.Matriculas.Include(m => m.Saude).FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });
            }

            if (matricula.Saude == null)
            {
                matricula.Saude = new Saude();
            }

            var saude = matricula.Saude;

            saude.PossuiAlergia = dto.PossuiAlergia;
            saude.DescricaoAlergia = dto.DescricaoAlergia;

            saude.UsaMedicacaoContinua = dto.UsaMedicacaoContinua;
            saude.DescricaoMedicacao = dto.DescricaoMedicacao;

            saude.PossuiCondicaoSaude = dto.PossuiCondicaoSaude;
            saude.DescricaoCondicaoSaude = dto.DescricaoCondicaoSaude;

            saude.TeveInternacao = dto.TeveInternacao;
            saude.DescricaoInternacao = dto.DescricaoInternacao;

            saude.AcompanhamentoPsicologo = dto.AcompanhamentoPsicologo;
            saude.AcompanhamentoPsiquiatra = dto.AcompanhamentoPsiquiatra;
            saude.AcompanhamentoNeurologista = dto.AcompanhamentoNeurologista;
            saude.OutroAcompanhamento = dto.OutroAcompanhamento;

            saude.PossuiLaudoDiagnostico = dto.PossuiLaudoDiagnostico;
            saude.TDAH = dto.TDAH;
            saude.TEA = dto.TEA;
            saude.DI = dto.DI;
            saude.TOC = dto.TOC;
            saude.OutroDiagnostico = dto.OutroDiagnostico;

            saude.OrientacoesEspecificas = dto.OrientacoesEspecificas;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Dados de saúde salvos com sucesso.",
                matriculaId = matricula.MatriculaId
            });
        }

        [HttpPut("{id:int}/composicao-familiar")]
        public async Task<IActionResult> SalvarComposicaoFamiliar(int id, [FromBody] SalvarComposicaoFamiliarDTO dto)
        {
            var matricula = await _context.Matriculas.Include(m => m.ComposicaoFamiliar).ThenInclude(c => c.Familiares).FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });
            }

            var composicao = matricula.ComposicaoFamiliar;

            if (composicao == null)
            {
                composicao = new ComposicaoFamiliar
                {
                    Matricula = matricula,
                    Familiares = new()
                };

                matricula.ComposicaoFamiliar = composicao;
            }

            composicao.DescricaoOrganizacaoFamilia = dto.DescricaoOrganizacaoFamilia;

            composicao.OutrasPessoasQueAuxiliam = dto.OutrasPessoasQueAuxiliam;

            composicao.MembrosEmSituacaoDeDificuldade = dto.MembrosEmSituacaoDeDificuldade;

            // Substitui a lista anterior pelos familiares enviados.
            // Assim, a edição não duplica os registros anteriores.
            composicao.Familiares.Clear();

            foreach (var familiarDto in dto.Familiares)
            {
                var familiar = new Familiar
                {
                    Nome = familiarDto.Nome,
                    Vinculo = familiarDto.Vinculo,
                    Idade = familiarDto.Idade,
                    Escolaridade = familiarDto.Escolaridade,
                    Matricula = matricula,
                    ComposicaoFamiliar = composicao
                };

                composicao.Familiares.Add(familiar);
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Composição familiar salva com sucesso.",
                matriculaId = matricula.MatriculaId,
                quantidadeFamiliares = composicao.Familiares.Count
            });
        }

        [HttpPut("{id:int}/condicoes-vida-rotina")]
        public async Task<IActionResult> SalvarCondicoesVidaRotina(int id, [FromBody] SalvarCondicoesVidaRotinaDTO dto)
        {
            var matricula = await _context.Matriculas.Include(m => m.CondicoesVidaRotina).FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });
            }

            if (matricula.CondicoesVidaRotina == null)
            {
                matricula.CondicoesVidaRotina = new CondicoesVidaRotina
                {
                    Matricula = matricula
                };
            }

            var condicoes = matricula.CondicoesVidaRotina;

            condicoes.TipoMoradiaPropria = dto.TipoMoradiaPropria;
            condicoes.TipoMoradiaAlugada = dto.TipoMoradiaAlugada;
            condicoes.TipoMoradiaCedida = dto.TipoMoradiaCedida;
            condicoes.NumeroDeComodos = dto.NumeroDeComodos;

            condicoes.DescricaoRotinaDiaria = dto.DescricaoRotinaDiaria;
            condicoes.ComQuemFicaForaDaEscola = dto.ComQuemFicaForaDaEscola;

            condicoes.DificuldadeFamiliaFinanceira = dto.DificuldadeFamiliaFinanceira;
            condicoes.DificuldadeFamiliaMoradia = dto.DificuldadeFamiliaMoradia;
            condicoes.DificuldadeFamiliaAlimentacao = dto.DificuldadeFamiliaAlimentacao;
            condicoes.DificuldadeFamiliaAcessoServicos = dto.DificuldadeFamiliaAcessoServicos;
            condicoes.DificuldadeFamiliaOutro = dto.DificuldadeFamiliaOutro;

            condicoes.FamiliaPossuiRedeApoio = dto.FamiliaPossuiRedeApoio;

            condicoes.PossuiMatriculaEscola = dto.PossuiMatriculaEscola;
            condicoes.AnoSerie = dto.AnoSerie;
            condicoes.Turno = dto.Turno;
            condicoes.FrequentaEscolaRegularmente = dto.FrequentaEscolaRegularmente;
            condicoes.ApresentouFaltasFrequentes = dto.ApresentouFaltasFrequentes;
            condicoes.DescricaoMotivo = dto.DescricaoMotivo;

            condicoes.DescricaoDificuldadeAprendizagem = dto.DescricaoDificuldadeAprendizagem;
            condicoes.DescricaoProblemaComportamento = dto.DescricaoProblemaComportamento;
            condicoes.DescricaoEscolaJaAcionouPais = dto.DescricaoEscolaJaAcionouPais;
            condicoes.RelacaoColegasProfessores = dto.RelacaoColegasProfessores;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Condições de vida e rotina salvas com sucesso.",
                matriculaId = matricula.MatriculaId
            });
        }

        [HttpPut("{id:int}/desenvolvimento-comportamento")]
        public async Task<IActionResult> SalvarDesenvolvimentoComportamento(int id, [FromBody] SalvarDesenvolvimentoComportamentoDTO dto)
        {
            var matricula = await _context.Matriculas.Include(m => m.DesenvolvimentoComportamento).FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });
            }

            if (matricula.DesenvolvimentoComportamento == null)
            {
                matricula.DesenvolvimentoComportamento =
                    new DesenvolvimentoComportamento
                    {
                        Matricula = matricula
                    };
            }

            var desenvolvimento = matricula.DesenvolvimentoComportamento;

            desenvolvimento.DescricaoGeral = dto.DescricaoGeral;
            desenvolvimento.ExpressaSentimentoComFacilidade = dto.ExpressaSentimentoComFacilidade;

            desenvolvimento.TimidezExcessiva = dto.TimidezExcessiva;
            desenvolvimento.Agressividade = dto.Agressividade;
            desenvolvimento.Isolamento = dto.Isolamento;
            desenvolvimento.Agitacao = dto.Agitacao;
            desenvolvimento.Ansiedade = dto.Ansiedade;
            desenvolvimento.ApresentaOutros = dto.ApresentaOutros;

            desenvolvimento.PossuiMudancasRecentes = dto.PossuiMudancasRecentes;
            desenvolvimento.ComoReageRegras = dto.ComoReageRegras;
            desenvolvimento.RelacaoComResponsaveis = dto.RelacaoComResponsaveis;
            desenvolvimento.PossuiMomentosFamilia = dto.PossuiMomentosFamilia;
            desenvolvimento.PossuiConflitosFrequentes = dto.PossuiConflitosFrequentes;

            desenvolvimento.FamiliaPossuiSituacaoRuimRecente = dto.FamiliaPossuiSituacaoRuimRecente;
            desenvolvimento.HouveViolenciaDomestica = dto.HouveViolenciaDomestica;
            desenvolvimento.HouveNegligencia = dto.HouveNegligencia;
            desenvolvimento.HouveTrabalhoInfantil = dto.HouveTrabalhoInfantil;
            desenvolvimento.HouveUsoDeDrogasAlcool = dto.HouveUsoDeDrogasAlcool;
            desenvolvimento.HouveReclusosEgressosDaPrisao = dto.HouveReclusosEgressosDaPrisao;
            desenvolvimento.HouveOutros = dto.HouveOutros;

            desenvolvimento.FamiliaFoiAcompanhada = dto.FamiliaFoiAcompanhada;
            desenvolvimento.CR​​AS = dto.CR​​AS;
            desenvolvimento.CREAS = dto.CREAS;
            desenvolvimento.ConselhoTutelar = dto.ConselhoTutelar;
            desenvolvimento.Saude = dto.Saude;
            desenvolvimento.AcompanhadaOutros = dto.AcompanhadaOutros;

            desenvolvimento.InformacaoImportante = dto.InformacaoImportante;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Dados de desenvolvimento e comportamento salvos com sucesso.",
                matriculaId = matricula.MatriculaId
            });
        }

        [HttpPut("{id:int}/expectativa")]
        public async Task<IActionResult> SalvarExpectativa(int id, [FromBody] SalvarExpectativaDTO dto)
        {
            var matricula = await _context.Matriculas.Include(m => m.Expectativa).FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });
            }

            if (matricula.Expectativa == null)
            {
                matricula.Expectativa = new Expectativa
                {
                    Matricula = matricula
                };
            }

            var expectativa = matricula.Expectativa;

            expectativa.PorqueDaInscricao = dto.PorqueDaInscricao;
            expectativa.ExpectativaDeDesenvolvimento = dto.ExpectativaDeDesenvolvimento;

            expectativa.DisponibilidadeReunioesAtividades = dto.DisponibilidadeReunioesAtividades;
            expectativa.PrefereWhatsapp = dto.PrefereWhatsapp;
            expectativa.PrefereLigacao = dto.PrefereLigacao;
            expectativa.PrefereRecado = dto.PrefereRecado;

            expectativa.DificuldadeParaParticipar = dto.DificuldadeParaParticipar;

            expectativa.PossuiOutraAtividade = dto.PossuiOutraAtividade;
            expectativa.ABDA = dto.ABDA;
            expectativa.Robotica = dto.Robotica;
            expectativa.AtividadeOutros = dto.AtividadeOutros;
            expectativa.DiasDaSemana = dto.DiasDaSemana;
            expectativa.Horario = dto.Horario;

            expectativa.AceitarTermoResponsabilidade = dto.AceitarTermoResponsabilidade;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Expectativa salva com sucesso.",
                matriculaId = matricula.MatriculaId
            });
        }

        [HttpPut("{id:int}/checklist-tecnico")]
        public async Task<IActionResult> SalvarChecklistTecnico(int id, [FromBody] SalvarChecklistTecnicoDTO dto)
        {
            var matricula = await _context.Matriculas.Include(m => m.ChecklistTecnico).FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });
            }

            if (matricula.ChecklistTecnico == null)
            {
                matricula.ChecklistTecnico = new ChecklistTecnico
                {
                    Matricula = matricula
                };
            }

            var checklist = matricula.ChecklistTecnico;

            checklist.ViolacaoDireitos = dto.ViolacaoDireitos;
            checklist.Negligencia = dto.Negligencia;
            checklist.Violencia = dto.Violencia;
            checklist.Abandono = dto.Abandono;

            checklist.BaixaFrequenciaEscolar = dto.BaixaFrequenciaEscolar;
            checklist.VulnerabilidadeSocioEconomica = dto.VulnerabilidadeSocioEconomica;
            checklist.ConflitosFamiliares = dto.ConflitosFamiliares;
            checklist.SobrecargaResponsavel = dto.SobrecargaResponsavel;

            checklist.DificuldadeSocializacao = dto.DificuldadeSocializacao;
            checklist.ProblemasComportamento = dto.ProblemasComportamento;
            checklist.PoucaParticipacaoFamiliar = dto.PoucaParticipacaoFamiliar;

            checklist.EncaminhamentoSugerido = dto.EncaminhamentoSugerido;
            checklist.ObservacaoTecnica = dto.ObservacaoTecnica;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Checklist técnico salvo com sucesso.",
                matriculaId = matricula.MatriculaId
            });
        }
    }
}
