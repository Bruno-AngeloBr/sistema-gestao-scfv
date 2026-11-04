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
                .Where(ma => ma.TurmaAtividadeId == dto.TurmaAtividadeId)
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
    }
}
