using Microsoft.AspNetCore.Http;
using APIWeb_SCFV.Context;
using APIWeb_SCFV.Models.DTOs.MatriculasAtividades;
using APIWeb_SCFV.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace APIWeb_SCFV.Controllers
{
    [Authorize(Roles = "1,2,3")]
    [Route("api")]
    [ApiController]
    public class MatriculasAtividadesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MatriculasAtividadesController(AppDbContext context)
        {
            _context = context;
        }

        // Listar alunos inscritos
        [HttpGet("TurmaAtividades/{turmaAtividadeId}/matriculas")]
        public async Task<IActionResult> ListarInscritos(int turmaAtividadeId)
        {
            var atividadeExiste = await _context.TurmasAtividades.AnyAsync(ta => ta.TurmaAtividadeId == turmaAtividadeId);

            if (!atividadeExiste)
                return NotFound(new
                {
                    mensagem = "Atividade da turma não encontrada."
                });

            var matriculas = await _context.MatriculasAtividades
                .Where(ma => ma.TurmaAtividadeId == turmaAtividadeId && ma.Ativa)
                .Select(ma => new
                {
                    ma.MatriculaAtividadeId,
                    ma.MatriculaId,
                    ma.TurmaAtividadeId
                })
                .ToListAsync();

            return Ok(matriculas);
        }

        // Inscrever ou reativar aluno
        [HttpPost("Matriculas/{matriculaId}/atividades")]
        public async Task<IActionResult> Inscrever(int matriculaId,InscreverMatriculaAtividadeDTO dto)
        {
            var matricula = await _context.Matriculas.FirstOrDefaultAsync(m => m.MatriculaId == matriculaId);

            if (matricula == null)
                return NotFound(new
                {
                    mensagem = "Matrícula não encontrada."
                });

            var turmaAtividade = await _context.TurmasAtividades.FirstOrDefaultAsync(ta => ta.TurmaAtividadeId == dto.TurmaAtividadeId);

            if (turmaAtividade == null)
                return NotFound(new
                {
                    mensagem = "Atividade da turma não encontrada."
                });

            if (matricula.TurmaId == null ||
                matricula.TurmaId != turmaAtividade.TurmaId)
            {
                return BadRequest(new
                {
                    mensagem = "O aluno não pertence à turma dessa atividade."
                });
            }

            var inscricao = await _context.MatriculasAtividades
                .FirstOrDefaultAsync(ma =>
                    ma.MatriculaId == matriculaId &&
                    ma.TurmaAtividadeId == dto.TurmaAtividadeId);

            if (inscricao != null)
            {
                if (inscricao.Ativa)
                    return Conflict(new
                    {
                        mensagem = "O aluno já está inscrito nessa atividade."
                    });

                inscricao.Ativa = true;

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    mensagem = "Inscrição reativada com sucesso.",
                    inscricao.MatriculaAtividadeId,
                    inscricao.MatriculaId,
                    inscricao.TurmaAtividadeId,
                    inscricao.Ativa
                });
            }

            inscricao = new MatriculaAtividade
            {
                MatriculaId = matriculaId,
                TurmaAtividadeId = dto.TurmaAtividadeId,
                Ativa = true
            };

            _context.MatriculasAtividades.Add(inscricao);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Aluno inscrito na atividade com sucesso.",
                inscricao.MatriculaAtividadeId,
                inscricao.MatriculaId,
                inscricao.TurmaAtividadeId,
                inscricao.Ativa
            });
        }

        // Encerrar inscrição
        [HttpDelete("Matriculas/{matriculaId}/atividades/{turmaAtividadeId}")]
        public async Task<IActionResult> RemoverInscricao(int matriculaId, int turmaAtividadeId)
        {
            var inscricao = await _context.MatriculasAtividades
                .FirstOrDefaultAsync(ma =>
                    ma.MatriculaId == matriculaId &&
                    ma.TurmaAtividadeId == turmaAtividadeId);

            if (inscricao == null)
                return NotFound(new
                {
                    mensagem = "Inscrição não encontrada."
                });

            if (!inscricao.Ativa)
                return BadRequest(new
                {
                    mensagem = "Essa inscrição já está encerrada."
                });

            inscricao.Ativa = false;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Inscrição encerrada com sucesso."
            });
        }
    }
}
