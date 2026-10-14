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
    }
}
