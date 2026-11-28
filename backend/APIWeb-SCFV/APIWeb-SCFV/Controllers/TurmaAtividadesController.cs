using Microsoft.AspNetCore.Http;
using APIWeb_SCFV.Context;
using APIWeb_SCFV.Models.DTOs.TurmaAtividades;
using APIWeb_SCFV.Models;
using APIWeb_SCFV.Models.Enums;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace APIWeb_SCFV.Controllers
{
    [Authorize]
    [Route("api/Turmas/{turmaId}/atividades")]
    [ApiController]
    public class TurmaAtividadesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TurmaAtividadesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Listar(int turmaId)
        {
            var turmaExiste = await _context.Turmas.AnyAsync(t => t.TurmaId == turmaId);

            if (!turmaExiste)
                return NotFound(new { mensagem = "Turma não encontrada." });

            var atividades = await _context.TurmasAtividades
                .Where(ta => ta.TurmaId == turmaId)
                .Include(ta => ta.Atividade)
                .OrderBy(ta => ta.DiaSemana)
                .ThenBy(ta => ta.Periodo)
                .Select(ta => new TurmaAtividadeRespostaDTO
                {
                    TurmaAtividadeId = ta.TurmaAtividadeId,
                    TurmaId = ta.TurmaId,
                    AtividadeId = ta.AtividadeId,
                    NomeAtividade = ta.Atividade.Nome,
                    DiaSemana = ta.DiaSemana,
                    Periodo = ta.Periodo
                })
                .ToListAsync();

            return Ok(atividades);
        }

        [HttpPost]
        [Authorize(Roles = "1,2,3")]
        public async Task<IActionResult> Adicionar(int turmaId, CriarTurmaAtividadeDTO dto)
        {
            var turmaExiste = await _context.Turmas.AnyAsync(t => t.TurmaId == turmaId);

            if (!turmaExiste)
                return NotFound(new { mensagem = "Turma não encontrada." });

            var atividadeExiste = await _context.Atividades.AnyAsync(a => a.AtividadeId == dto.AtividadeId);

            if (!atividadeExiste)
                return NotFound(new { mensagem = "Atividade não encontrada." });

            if (!Enum.IsDefined(typeof(DiaSemana), dto.DiaSemana) || !Enum.IsDefined(typeof(Periodo), dto.Periodo))
            {
                return BadRequest(new
                {
                    mensagem = "Dia da semana ou período inválido."
                });
            }

            var associacaoExiste = await _context.TurmasAtividades
                .AnyAsync(ta =>
                    ta.TurmaId == turmaId &&
                    ta.AtividadeId == dto.AtividadeId &&
                    ta.DiaSemana == dto.DiaSemana &&
                    ta.Periodo == dto.Periodo);

            if (associacaoExiste)
                return Conflict(new
                {
                    mensagem = "Essa atividade já está cadastrada nesse dia e período para a turma."
                });

            var turmaAtividade = new TurmaAtividade
            {
                TurmaId = turmaId,
                AtividadeId = dto.AtividadeId,
                DiaSemana = dto.DiaSemana,
                Periodo = dto.Periodo
            };

            _context.TurmasAtividades.Add(turmaAtividade);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Atividade adicionada à turma com sucesso.",
                turmaAtividadeId = turmaAtividade.TurmaAtividadeId
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "1,2,3")]
        public async Task<IActionResult> Atualizar(int turmaId, int id, AtualizarTurmaAtividadeDTO dto)
        {
            var turmaAtividade = await _context.TurmasAtividades
                .FirstOrDefaultAsync(ta =>
                    ta.TurmaAtividadeId == id &&
                    ta.TurmaId == turmaId);

            if (turmaAtividade == null)
                return NotFound(new
                {
                    mensagem = "Atividade não encontrada nessa turma."
                });

            if (!Enum.IsDefined(typeof(DiaSemana), dto.DiaSemana) || !Enum.IsDefined(typeof(Periodo), dto.Periodo))
            {
                return BadRequest(new
                {
                    mensagem = "Dia da semana ou período inválido."
                });
            }

            var conflito = await _context.TurmasAtividades
                .AnyAsync(ta =>
                    ta.TurmaId == turmaId &&
                    ta.AtividadeId == turmaAtividade.AtividadeId &&
                    ta.DiaSemana == dto.DiaSemana &&
                    ta.Periodo == dto.Periodo &&
                    ta.TurmaAtividadeId != id);

            if (conflito)
                return Conflict(new
                {
                    mensagem = "Essa atividade já está cadastrada nesse dia e período para a turma."
                });

            turmaAtividade.DiaSemana = dto.DiaSemana;
            turmaAtividade.Periodo = dto.Periodo;

            await _context.SaveChangesAsync();

            return Ok(new { mensagem = "Atividade atualizada com sucesso." });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "1,2,3")]
        public async Task<IActionResult> Remover(int turmaId, int id)
        {
            var turmaAtividade = await _context.TurmasAtividades
                .Include(ta => ta.MatriculasAtividades)
                .Include(ta => ta.Chamadas)
                .FirstOrDefaultAsync(ta =>
                    ta.TurmaAtividadeId == id &&
                    ta.TurmaId == turmaId);

            if (turmaAtividade == null)
                return NotFound(new
                {
                    mensagem = "Atividade não encontrada nessa turma."
                });

            if (turmaAtividade.MatriculasAtividades.Any() || turmaAtividade.Chamadas.Any())
            {
                return Conflict(new
                {
                    mensagem = "Não é possível remover uma atividade que possui alunos inscritos ou chamadas registradas."
                });
            }

            _context.TurmasAtividades.Remove(turmaAtividade);
            await _context.SaveChangesAsync();

            return Ok(new { mensagem = "Atividade removida da turma com sucesso." });
        }
    }
}
