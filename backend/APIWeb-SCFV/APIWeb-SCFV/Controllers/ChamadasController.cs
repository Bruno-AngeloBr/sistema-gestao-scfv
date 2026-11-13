using Microsoft.AspNetCore.Http;
using APIWeb_SCFV.Models.DTOs.Chamadas;
using APIWeb_SCFV.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using APIWeb_SCFV.Context;

namespace APIWeb_SCFV.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChamadasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChamadasController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> CriarChamada([FromBody] CriarChamadaDTO dto)
        {
            // Validar data
            if (dto.Data == default)
                return BadRequest("Informe uma data válida.");

            // Verificar se a atividade da turma existe
            var turmaAtividade = await _context.TurmasAtividades
                .FirstOrDefaultAsync(ta =>
                    ta.TurmaAtividadeId == dto.TurmaAtividadeId);

            if (turmaAtividade == null)
                return NotFound("Atividade da turma não encontrada.");

            // Verificar se já existe chamada para essa atividade nessa data
            var data = dto.Data.Date;

            var chamadaExiste = await _context.Chamadas
                .AnyAsync(c =>
                    c.TurmaAtividadeId == dto.TurmaAtividadeId &&
                    c.Data == data);

            if (chamadaExiste)
                return Conflict("Já existe uma chamada para essa atividade nesta data.");

            // Buscar alunos inscritos na atividade
            var matriculas = await _context.MatriculasAtividades
                .Where(ma =>
                    ma.TurmaAtividadeId == dto.TurmaAtividadeId &&
                    ma.Ativa)
                .Select(ma => ma.MatriculaId)
                .ToListAsync();

            if (!matriculas.Any())
                return BadRequest("Não existem alunos inscritos nesta atividade.");

            // 5. Criar chamada
            var chamada = new Chamada
            {
                TurmaAtividadeId = dto.TurmaAtividadeId,
                Data = data,

                Frequencias = matriculas.Select(matriculaId =>
                    new Frequencia
                    {
                        MatriculaId = matriculaId,
                        Presente = true
                    }).ToList()
            };

            // 6. Salvar
            _context.Chamadas.Add(chamada);

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException)
            {
                // Protege também contra duas requisições simultâneas
                return Conflict("Já existe uma chamada para essa atividade nesta data.");
            }

            return CreatedAtAction(nameof(CriarChamada),new { id = chamada.ChamadaId },new
            {
                mensagem = "Chamada criada com sucesso.",
                chamadaId = chamada.ChamadaId,
                turmaAtividadeId = chamada.TurmaAtividadeId,
                data = chamada.Data,
                quantidadeAlunos = chamada.Frequencias.Count
            });
        }

        [HttpGet("{chamadaId}")]
        public async Task<IActionResult> BuscarChamada(int chamadaId)
        {
            var chamada = await _context.Chamadas
                .Where(c => c.ChamadaId == chamadaId)
                .Select(c => new ChamadaRespostaDTO
                {
                    ChamadaId = c.ChamadaId,
                    TurmaAtividadeId = c.TurmaAtividadeId,
                    NomeTurma = c.TurmaAtividade.Turma.Nome,
                    NomeAtividade = c.TurmaAtividade.Atividade.Nome,
                    DiaSemana = c.TurmaAtividade.DiaSemana.ToString(),
                    Periodo = c.TurmaAtividade.Periodo.ToString(),
                    Data = c.Data,

                    Frequencias = c.Frequencias
                        .Select(f => new FrequenciaRespostaDTO
                        {
                            FrequenciaId = f.FrequenciaId,
                            MatriculaId = f.MatriculaId,
                            CriancaId = f.Matricula.CriancaId,
                            NomeCompleto = f.Matricula.Crianca.NomeCompleto,
                            Presente = f.Presente
                        })
                        .ToList()
                })
                .FirstOrDefaultAsync();

            if (chamada == null)
                return NotFound("Chamada não encontrada.");

            return Ok(chamada);
        }

        [HttpPut("{chamadaId}/frequencias")]
        public async Task<IActionResult> AtualizarFrequencias(int chamadaId, [FromBody] AtualizarFrequenciasDTO dto)
        {
            // Verificar se a chamada existe
            var chamadaExiste = await _context.Chamadas.AnyAsync(c => c.ChamadaId == chamadaId);

            if (!chamadaExiste)
                return NotFound("Chamada não encontrada.");

            // Verificar se a lista não está vazia
            if (dto.Frequencias == null || !dto.Frequencias.Any())
                return BadRequest("Informe as frequências que deseja atualizar.");

            // Verificar IDs duplicados
            var ids = dto.Frequencias.Select(f => f.FrequenciaId).ToList();

            if (ids.Distinct().Count() != ids.Count)
                return BadRequest("A lista contém frequências duplicadas.");

            // Buscar somente frequências pertencentes à chamada
            var frequencias = await _context.Frequencias
                .Where(f =>
                    f.ChamadaId == chamadaId &&
                    ids.Contains(f.FrequenciaId))
                .ToListAsync();

            // Validar se todos os registros pertencem à chamada
            if (frequencias.Count != ids.Count)
                return BadRequest("Uma ou mais frequências não pertencem a esta chamada.");

            // Atualizar as presenças
            foreach (var frequencia in frequencias)
            {
                var atualizacao = dto.Frequencias
                    .First(f => f.FrequenciaId == frequencia.FrequenciaId);

                frequencia.Presente = atualizacao.Presente;
            }

            // Salvar alterações
            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Frequências atualizadas com sucesso.",
                chamadaId = chamadaId,
                quantidadeAtualizada = frequencias.Count
            });
        }
    }
}
