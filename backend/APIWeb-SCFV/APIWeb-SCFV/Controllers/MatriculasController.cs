using APIWeb_SCFV.Context;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using APIWeb_SCFV.Models.DTOs;
using APIWeb_SCFV.Models.DTOs.Matriculas;
using APIWeb_SCFV.Models.Matriculas;
using APIWeb_SCFV.Models.Enums;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using APIWeb_SCFV.Models.DTOs.AtribuicaoTurma;
using APIWeb_SCFV.Models;

namespace APIWeb_SCFV.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class MatriculasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MatriculasController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "1,2,3")]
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

        [Authorize(Roles = "1,2,3")]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> AtualizarMatriculaInicial(int id, [FromBody] CriarMatriculaInicialDTO dto)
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

            var matricula = await _context.Matriculas
                .Include(m => m.Crianca)
                .Include(m => m.Identificacao)
                .FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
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

            if (dataNascimento > hoje.AddYears(-idade))
            {
                idade--;
            }

            // Atualiza os dados da criança
            matricula.Crianca.NomeCompleto = dto.Crianca.NomeCompleto.Trim();
            matricula.Crianca.DataNascimento = dataNascimento;
            matricula.Crianca.Idade = idade;
            matricula.Crianca.Sexo = dto.Crianca.Sexo;
            matricula.Crianca.RG = dto.Crianca.RG;
            matricula.Crianca.CPF = dto.Crianca.CPF;

            // Atualiza a identificação
            var identificacao = matricula.Identificacao;

            identificacao.Endereco = dto.Identificacao.Endereco;
            identificacao.Bairro = dto.Identificacao.Bairro;
            identificacao.DescricaoNecessidade = dto.Identificacao.DescricaoNecessidade;

            identificacao.NomeDoResponsavel1 = dto.Identificacao.NomeDoResponsavel1;
            identificacao.GrauParentescoResponsavel1 = dto.Identificacao.GrauParentescoResponsavel1;
            identificacao.TelefoneDoResponsavel1 = dto.Identificacao.TelefoneDoResponsavel1;
            identificacao.RGResponsavel1 = dto.Identificacao.RGResponsavel1;
            identificacao.CPFResponsavel1 = dto.Identificacao.CPFResponsavel1;
            identificacao.ProfissaoResponsavel1 = dto.Identificacao.ProfissaoResponsavel1;
            identificacao.LocalDeTrabalhoResponsavel1 = dto.Identificacao.LocalDeTrabalhoResponsavel1;
            identificacao.RendaMensalResponsavel1 = dto.Identificacao.RendaMensalResponsavel1;

            identificacao.NomeDoResponsavel2 = dto.Identificacao.NomeDoResponsavel2;
            identificacao.GrauParentescoResponsavel2 = dto.Identificacao.GrauParentescoResponsavel2;
            identificacao.TelefoneDoResponsavel2 = dto.Identificacao.TelefoneDoResponsavel2;
            identificacao.RGResponsavel2 = dto.Identificacao.RGResponsavel2;
            identificacao.CPFResponsavel2 = dto.Identificacao.CPFResponsavel2;
            identificacao.ProfissaoResponsavel2 = dto.Identificacao.ProfissaoResponsavel2;
            identificacao.LocalDeTrabalhoResponsavel2 = dto.Identificacao.LocalDeTrabalhoResponsavel2;
            identificacao.RendaMensalResponsavel2 = dto.Identificacao.RendaMensalResponsavel2;

            identificacao.PrincipalResponsavelDiaADia = dto.Identificacao.PrincipalResponsavelDiaADia;
            identificacao.NumeroNIS = dto.Identificacao.NumeroNIS;
            identificacao.RecebeBeneficios = dto.Identificacao.RecebeBeneficios;
            identificacao.BolsaFamilia = dto.Identificacao.BolsaFamilia;
            identificacao.BPC = dto.Identificacao.BPC;
            identificacao.AuxilioBrasil = dto.Identificacao.AuxilioBrasil;
            identificacao.Outros = dto.Identificacao.Outros;
            identificacao.ValorBeneficio = dto.Identificacao.ValorBeneficio;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Dados iniciais da matrícula atualizados com sucesso.",
                matriculaId = matricula.MatriculaId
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
                    m.DataMatricula,
                    m.Status,
                    m.TurmaId,

                    Crianca = new
                    {
                        m.Crianca.CriancaId,
                        m.Crianca.NomeCompleto,
                        m.Crianca.DataNascimento,
                        m.Crianca.Idade,
                        m.Crianca.Sexo,
                        m.Crianca.RG,
                        m.Crianca.CPF
                    },

                    Identificacao = m.Identificacao == null ? null : new
                    {
                        m.Identificacao.Endereco,
                        m.Identificacao.Bairro,
                        m.Identificacao.DescricaoNecessidade,

                        m.Identificacao.NomeDoResponsavel1,
                        m.Identificacao.GrauParentescoResponsavel1,
                        m.Identificacao.TelefoneDoResponsavel1,
                        m.Identificacao.RGResponsavel1,
                        m.Identificacao.CPFResponsavel1,
                        m.Identificacao.ProfissaoResponsavel1,
                        m.Identificacao.LocalDeTrabalhoResponsavel1,
                        m.Identificacao.RendaMensalResponsavel1,

                        m.Identificacao.NomeDoResponsavel2,
                        m.Identificacao.GrauParentescoResponsavel2,
                        m.Identificacao.TelefoneDoResponsavel2,
                        m.Identificacao.RGResponsavel2,
                        m.Identificacao.CPFResponsavel2,
                        m.Identificacao.ProfissaoResponsavel2,
                        m.Identificacao.LocalDeTrabalhoResponsavel2,
                        m.Identificacao.RendaMensalResponsavel2,

                        m.Identificacao.PrincipalResponsavelDiaADia,
                        m.Identificacao.NumeroNIS,
                        m.Identificacao.RecebeBeneficios,
                        m.Identificacao.BolsaFamilia,
                        m.Identificacao.BPC,
                        m.Identificacao.AuxilioBrasil,
                        m.Identificacao.Outros,
                        m.Identificacao.ValorBeneficio
                    },

                    Saude = m.Saude == null ? null : new
                    {
                        m.Saude.PossuiAlergia,
                        m.Saude.DescricaoAlergia,
                        m.Saude.UsaMedicacaoContinua,
                        m.Saude.DescricaoMedicacao,
                        m.Saude.PossuiCondicaoSaude,
                        m.Saude.DescricaoCondicaoSaude,
                        m.Saude.TeveInternacao,
                        m.Saude.DescricaoInternacao,
                        m.Saude.AcompanhamentoPsicologo,
                        m.Saude.AcompanhamentoPsiquiatra,
                        m.Saude.AcompanhamentoNeurologista,
                        m.Saude.OutroAcompanhamento,
                        m.Saude.PossuiLaudoDiagnostico,
                        m.Saude.TDAH,
                        m.Saude.TEA,
                        m.Saude.DI,
                        m.Saude.TOC,
                        m.Saude.OutroDiagnostico,
                        m.Saude.OrientacoesEspecificas
                    },

                    ComposicaoFamiliar = m.ComposicaoFamiliar == null
                        ? null
                        : new
                        {
                            m.ComposicaoFamiliar.DescricaoOrganizacaoFamilia,
                            m.ComposicaoFamiliar.OutrasPessoasQueAuxiliam,
                            m.ComposicaoFamiliar.MembrosEmSituacaoDeDificuldade,

                            Familiares = m.ComposicaoFamiliar.Familiares
                                .Select(f => new
                                {
                                    f.FamiliarId,
                                    f.Nome,
                                    f.Vinculo,
                                    f.Idade,
                                    f.Escolaridade
                                })
                                .ToList()
                        },

                    CondicoesVidaRotina = m.CondicoesVidaRotina == null
                        ? null
                        : new
                        {
                            m.CondicoesVidaRotina.TipoMoradiaPropria,
                            m.CondicoesVidaRotina.TipoMoradiaAlugada,
                            m.CondicoesVidaRotina.TipoMoradiaCedida,
                            m.CondicoesVidaRotina.NumeroDeComodos,
                            m.CondicoesVidaRotina.DescricaoRotinaDiaria,
                            m.CondicoesVidaRotina.ComQuemFicaForaDaEscola,
                            m.CondicoesVidaRotina.DificuldadeFamiliaFinanceira,
                            m.CondicoesVidaRotina.DificuldadeFamiliaMoradia,
                            m.CondicoesVidaRotina.DificuldadeFamiliaAlimentacao,
                            m.CondicoesVidaRotina.DificuldadeFamiliaAcessoServicos,
                            m.CondicoesVidaRotina.DificuldadeFamiliaOutro,
                            m.CondicoesVidaRotina.FamiliaPossuiRedeApoio,
                            m.CondicoesVidaRotina.PossuiMatriculaEscola,
                            m.CondicoesVidaRotina.NomeEscola,
                            m.CondicoesVidaRotina.AnoSerie,
                            m.CondicoesVidaRotina.Turno,
                            m.CondicoesVidaRotina.FrequentaEscolaRegularmente,
                            m.CondicoesVidaRotina.ApresentouFaltasFrequentes,
                            m.CondicoesVidaRotina.DescricaoMotivo,
                            m.CondicoesVidaRotina.DescricaoDificuldadeAprendizagem,
                            m.CondicoesVidaRotina.DescricaoProblemaComportamento,
                            m.CondicoesVidaRotina.DescricaoEscolaJaAcionouPais,
                            m.CondicoesVidaRotina.RelacaoColegasProfessores
                        },

                    DesenvolvimentoComportamento = m.DesenvolvimentoComportamento == null
                        ? null
                        : new
                        {
                            m.DesenvolvimentoComportamento.DescricaoGeral,
                            m.DesenvolvimentoComportamento.ExpressaSentimentoComFacilidade,
                            m.DesenvolvimentoComportamento.TimidezExcessiva,
                            m.DesenvolvimentoComportamento.Agressividade,
                            m.DesenvolvimentoComportamento.Isolamento,
                            m.DesenvolvimentoComportamento.Agitacao,
                            m.DesenvolvimentoComportamento.Ansiedade,
                            m.DesenvolvimentoComportamento.ApresentaOutros,
                            m.DesenvolvimentoComportamento.PossuiMudancasRecentes,
                            m.DesenvolvimentoComportamento.ComoReageRegras,
                            m.DesenvolvimentoComportamento.RelacaoComResponsaveis,
                            m.DesenvolvimentoComportamento.PossuiMomentosFamilia,
                            m.DesenvolvimentoComportamento.PossuiConflitosFrequentes,
                            m.DesenvolvimentoComportamento.FamiliaPossuiSituacaoRuimRecente,
                            m.DesenvolvimentoComportamento.HouveViolenciaDomestica,
                            m.DesenvolvimentoComportamento.HouveNegligencia,
                            m.DesenvolvimentoComportamento.HouveTrabalhoInfantil,
                            m.DesenvolvimentoComportamento.HouveSeparacoesConflituosas,
                            m.DesenvolvimentoComportamento.HouveUsoDeDrogasAlcool,
                            m.DesenvolvimentoComportamento.HouveReclusosEgressosDaPrisao,
                            m.DesenvolvimentoComportamento.HouveOutros,
                            m.DesenvolvimentoComportamento.FamiliaFoiAcompanhada,
                            m.DesenvolvimentoComportamento.CR​AS,
                            m.DesenvolvimentoComportamento.CREAS,
                            m.DesenvolvimentoComportamento.ConselhoTutelar,
                            m.DesenvolvimentoComportamento.Saude,
                            m.DesenvolvimentoComportamento.AcompanhadaOutros,
                            m.DesenvolvimentoComportamento.InformacaoImportante
                        },

                    Expectativa = m.Expectativa == null
                        ? null
                        : new
                        {
                            m.Expectativa.PorqueDaInscricao,
                            m.Expectativa.ExpectativaDeDesenvolvimento,
                            m.Expectativa.DisponibilidadeReunioesAtividades,
                            m.Expectativa.PrefereWhatsapp,
                            m.Expectativa.PrefereLigacao,
                            m.Expectativa.PrefereRecado,
                            m.Expectativa.DificuldadeParaParticipar,
                            m.Expectativa.PossuiOutraAtividade,
                            m.Expectativa.ABDA,
                            m.Expectativa.Robotica,
                            m.Expectativa.AtividadeOutros,
                            m.Expectativa.DiasDaSemana,
                            m.Expectativa.Horario,
                            m.Expectativa.ManterDadosAtualizados,
                            m.Expectativa.InformarAusenciasDesistencia,
                            m.Expectativa.ParticiparAtividadesPropostas,
                            m.Expectativa.RespeitarNormasServico
                        },

                    ChecklistTecnico = m.ChecklistTecnico == null
                        ? null
                        : new
                        {
                            m.ChecklistTecnico.ViolacaoDireitos,
                            m.ChecklistTecnico.Negligencia,
                            m.ChecklistTecnico.Violencia,
                            m.ChecklistTecnico.Abandono,
                            m.ChecklistTecnico.BaixaFrequenciaEscolar,
                            m.ChecklistTecnico.VulnerabilidadeSocioEconomica,
                            m.ChecklistTecnico.ConflitosFamiliares,
                            m.ChecklistTecnico.SobrecargaResponsavel,
                            m.ChecklistTecnico.DificuldadeSocializacao,
                            m.ChecklistTecnico.ProblemasComportamento,
                            m.ChecklistTecnico.PoucaParticipacaoFamiliar,
                            m.ChecklistTecnico.ClassificacaoTecnica,
                            m.ChecklistTecnico.EncaminhamentoSugerido,
                            m.ChecklistTecnico.ObservacaoTecnica
                        }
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

        [HttpGet]
        public async Task<IActionResult> ListarMatriculas([FromQuery] string? nome, [FromQuery] StatusMatricula? status, [FromQuery] int? turmaId)
        {
            var consulta = _context.Matriculas.AsNoTracking().AsQueryable();

            if (!string.IsNullOrWhiteSpace(nome))
            {
                consulta = consulta.Where(m => m.Crianca.NomeCompleto.Contains(nome));
            }

            if (status.HasValue)
            {
                consulta = consulta.Where(m => m.Status == status.Value);
            }

            if (turmaId.HasValue)
            {
                consulta = consulta.Where(m => m.TurmaId == turmaId.Value);
            }

            var hoje = DateTime.Today;

            var matriculas = await consulta
                .OrderByDescending(m => m.DataMatricula)
                .Select(m => new
                {
                    m.MatriculaId,
                    m.DataMatricula,
                    m.Status,
                    m.TurmaId,
                    Turma = m.Turma == null ? null : new
                    {
                        m.Turma.Nome
                    },

                    Crianca = new
                    {
                        m.Crianca.CriancaId,
                        m.Crianca.NomeCompleto,
                        m.Crianca.DataNascimento,
                        Idade =
                            hoje.Year - m.Crianca.DataNascimento.Year -
                            (m.Crianca.DataNascimento.Date > hoje.AddYears(
                                -(hoje.Year - m.Crianca.DataNascimento.Year))
                                ? 1 : 0),
                        m.Crianca.Sexo
                    },

                    Identificacao = m.Identificacao == null ? null : new
                    {
                        m.Identificacao.NomeDoResponsavel1,
                        m.Identificacao.TelefoneDoResponsavel1,
                        m.Identificacao.Bairro,
                        RendaFamiliar =
                            m.Identificacao.RendaMensalResponsavel1 +
                            (m.Identificacao.RendaMensalResponsavel2 ?? 0) +
                            m.Identificacao.ValorBeneficio
                    },

                    CondicoesVidaRotina = m.CondicoesVidaRotina == null ? null : new
                    {
                        m.CondicoesVidaRotina.NomeEscola
                    },

                    Atividades = m.MatriculasAtividades
                        .Where(ma => ma.Ativa)
                        .Select(ma => new
                        {
                            ma.TurmaAtividade.Atividade.Nome,
                            ma.TurmaAtividade.Periodo
                        })
                        .ToList()
                })
                .ToListAsync();

            return Ok(matriculas);
        }

        [Authorize(Roles = "1,2,3")]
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

        [Authorize(Roles = "1,2,3")]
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

        [Authorize(Roles = "1,2,3")]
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
            condicoes.NomeEscola = dto.NomeEscola;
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

        [Authorize(Roles = "1,2,3")]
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
            desenvolvimento.HouveSeparacoesConflituosas = dto.HouveSeparacoesConflituosas;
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

        [Authorize(Roles = "1,2,3")]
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

            expectativa.ManterDadosAtualizados = dto.ManterDadosAtualizados;
            expectativa.InformarAusenciasDesistencia = dto.InformarAusenciasDesistencia;
            expectativa.ParticiparAtividadesPropostas = dto.ParticiparAtividadesPropostas;
            expectativa.RespeitarNormasServico = dto.RespeitarNormasServico;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Expectativa salva com sucesso.",
                matriculaId = matricula.MatriculaId
            });
        }

        [Authorize(Roles = "1,2,3")]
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

            checklist.ClassificacaoTecnica = dto.ClassificacaoTecnica;
            checklist.EncaminhamentoSugerido = dto.EncaminhamentoSugerido;
            checklist.ObservacaoTecnica = dto.ObservacaoTecnica;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Checklist técnico salvo com sucesso.",
                matriculaId = matricula.MatriculaId
            });
        }

        [Authorize(Roles = "1,2,3")]
        [HttpPut("{id:int}/encerrar")]
        public async Task<IActionResult> EncerrarMatricula(int id, [FromBody] EncerrarMatriculaDTO dto)
        {
            var matricula = await _context.Matriculas
                .Include(m => m.MatriculasAtividades)
                .FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
            {
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });
            }

            if (matricula.Status == StatusMatricula.Encerrada)
            {
                return BadRequest(new
                {
                    mensagem = "Esta matrícula já está encerrada."
                });
            }

            if (dto.DataDesligamento == default || dto.DataDesligamento.Date > DateTime.Today)
            {
                return BadRequest(new
                {
                    mensagem = "Informe uma data de desligamento válida."
                });
            }

            if (string.IsNullOrWhiteSpace(dto.MotivoDesligamento))
            {
                return BadRequest(new
                {
                    mensagem = "O motivo do desligamento é obrigatório."
                });
            }

            matricula.Status = StatusMatricula.Encerrada;
            matricula.DataDesligamento = dto.DataDesligamento.Date;
            matricula.MotivoDesligamento = dto.MotivoDesligamento.Trim();

            // Remover o vínculo com a turma
            matricula.TurmaId = null;

            // Desativar todas as inscrições nas atividades
            foreach (var inscricao in matricula.MatriculasAtividades)
            {   
                inscricao.Ativa = false;
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Matrícula encerrada com sucesso.",
                matriculaId = matricula.MatriculaId,
                status = matricula.Status.ToString(),
                dataDesligamento = matricula.DataDesligamento,
                motivoDesligamento = matricula.MotivoDesligamento
            });
        }

        [HttpGet("sem-turma")]
        public async Task<IActionResult> ListarMatriculasSemTurma()
        {
            var matriculas = await _context.Matriculas
                .Where(m => m.TurmaId == null && m.Status == StatusMatricula.Ativa)
                .Select(m => new MatriculaSemTurmaRespostaDTO
                {
                    MatriculaId = m.MatriculaId,
                    CriancaId = m.CriancaId,
                    NomeCompleto = m.Crianca.NomeCompleto,
                    DataNascimento = m.Crianca.DataNascimento,
                    Idade = m.Crianca.Idade,
                    DataMatricula = m.DataMatricula,
                    Status = m.Status.ToString()
                })
                .ToListAsync();

            return Ok(matriculas);
        }

        [Authorize(Roles = "1,2,3")]
        [HttpPost("{matriculaId}/atribuir-turma")]
        public async Task<IActionResult> AtribuirTurma(int matriculaId, [FromBody] AtribuirTurmaDTO dto)
        {
            var matricula = await _context.Matriculas.FirstOrDefaultAsync(m => m.MatriculaId == matriculaId);

            if (matricula == null)
                return NotFound("Matrícula não encontrada.");

            // Verificar se o aluno já possui turma
            if (matricula.TurmaId != null)
                return BadRequest("Este aluno já está vinculado a uma turma.");

            // Verificar se a turma existe
            var turmaExiste = await _context.Turmas
                .AnyAsync(t => t.TurmaId == dto.TurmaId);

            if (!turmaExiste)
                return NotFound("Turma não encontrada.");

            // Verificar se não existem IDs duplicados
            if (dto.TurmaAtividadeIds == null || dto.TurmaAtividadeIds.Count != dto.TurmaAtividadeIds.Distinct().Count())
            {
                return BadRequest("A lista de atividades contém valores inválidos ou duplicados.");
            }

            // Buscar atividades selecionadas que pertencem à turma
            var atividades = await _context.TurmasAtividades
                .Where(ta =>
                    ta.TurmaId == dto.TurmaId &&
                    dto.TurmaAtividadeIds.Contains(ta.TurmaAtividadeId))
                .ToListAsync();

            if (atividades.Count != dto.TurmaAtividadeIds.Count)
                return BadRequest("Uma ou mais atividades não pertencem à turma selecionada.");

            await using var transacao = await _context.Database.BeginTransactionAsync();

            try
            {
                matricula.TurmaId = dto.TurmaId;

                // Criar inscrições nas atividades selecionadas
                foreach (var atividade in atividades)
                {
                    _context.MatriculasAtividades.Add(new MatriculaAtividade
                    {
                        MatriculaId = matriculaId,
                        TurmaAtividadeId = atividade.TurmaAtividadeId,
                        Ativa = true
                    });
                }

                await _context.SaveChangesAsync();

                await transacao.CommitAsync();

                return Ok(new
                {
                    mensagem = "Aluno atribuído à turma e atividades com sucesso.",
                    matriculaId = matriculaId,
                    turmaId = dto.TurmaId,
                    atividadesInscritas = dto.TurmaAtividadeIds
                });
            }
            catch
            {
                await transacao.RollbackAsync();
                throw;
            }
        }

        [HttpGet("{matriculaId}/frequencias")]
        public async Task<IActionResult> ConsultarHistoricoFrequencia(int matriculaId)
        {
            // Verificar se a matrícula existe
            var matriculaExiste = await _context.Matriculas
                .AnyAsync(m => m.MatriculaId == matriculaId);

            if (!matriculaExiste)
                return NotFound("Matrícula não encontrada.");

            // Buscar histórico de frequência
            var historico = await _context.Frequencias
                .Where(f => f.MatriculaId == matriculaId)
                .OrderByDescending(f => f.Chamada.Data)
                .Select(f => new HistoricoFrequenciaDTO
                {
                    FrequenciaId = f.FrequenciaId,
                    ChamadaId = f.ChamadaId,
                    Data = f.Chamada.Data,

                    NomeTurma = f.Chamada.TurmaAtividade.Turma.Nome,
                    NomeAtividade = f.Chamada.TurmaAtividade.Atividade.Nome,
                    DiaSemana = f.Chamada.TurmaAtividade.DiaSemana.ToString(),
                    Periodo = f.Chamada.TurmaAtividade.Periodo.ToString(),

                    Presente = f.Presente
                })
                .ToListAsync();

            return Ok(historico);
        }

        [Authorize(Roles = "1")]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> ExcluirMatricula(int id)
        {
            var matricula = await _context.Matriculas
                .FirstOrDefaultAsync(m => m.MatriculaId == id);

            if (matricula == null)
                return NotFound("Matrícula não encontrada.");

            if (matricula.Status != StatusMatricula.Encerrada)
                return BadRequest("Só é possível excluir matrículas encerradas.");

            var possuiFrequencia = await _context.Frequencias.AnyAsync(f => f.MatriculaId == id);

            var possuiChamada = await _context.MatriculasAtividades
                .AnyAsync(ma =>
                    ma.MatriculaId == id &&
                    ma.TurmaAtividade.Chamadas.Any()
                );

            if (possuiFrequencia || possuiChamada)
                return BadRequest(
                    "Não é possível excluir esta matrícula, pois existem chamadas ou atividades vinculadas a ela."
                );

            using var transacao = await _context.Database.BeginTransactionAsync();

            try
            {
                var crianca = await _context.Criancas
                    .FirstOrDefaultAsync(c => c.CriancaId == matricula.CriancaId);

                // Remove as evoluções vinculadas à criança
                if (crianca != null)
                {
                    var evolucoes = await _context.Evolucoes
                        .Where(e => e.CriancaId == crianca.CriancaId)
                        .ToListAsync();

                    _context.Evolucoes.RemoveRange(evolucoes);
                }

                await _context.SaveChangesAsync();

                // Remove a matrícula e seus dados dependentes
                _context.Matriculas.Remove(matricula);
                await _context.SaveChangesAsync();

                // Remove o cadastro da criança
                if (crianca != null)
                {
                    _context.Criancas.Remove(crianca);
                    await _context.SaveChangesAsync();
                }

                await transacao.CommitAsync();

                return Ok(new
                {
                    mensagem = "Ficha de matrícula excluída com sucesso."
                });
            }
            catch
            {
                await transacao.RollbackAsync();
                return StatusCode(500, "Erro ao excluir a ficha de matrícula.");
            }
        }
    }
}
