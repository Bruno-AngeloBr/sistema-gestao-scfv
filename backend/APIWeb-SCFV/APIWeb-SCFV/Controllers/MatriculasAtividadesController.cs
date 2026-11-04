using Microsoft.AspNetCore.Http;
using APIWeb_SCFV.Context;
using APIWeb_SCFV.Models.DTOs.MatriculasAtividades;
using APIWeb_SCFV.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace APIWeb_SCFV.Controllers
{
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
                .Where(ma => ma.TurmaAtividadeId == turmaAtividadeId)
                .Select(ma => new
                {
                    ma.MatriculaAtividadeId,
                    ma.MatriculaId,
                    ma.TurmaAtividadeId
                })
                .ToListAsync();

            return Ok(matriculas);
        }

        // Inscrever aluno
        [HttpPost("Matriculas/{matriculaId}/atividades")]
        public async Task<IActionResult> Inscrever(int matriculaId, InscreverMatriculaAtividadeDTO dto)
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

            // Verifica se o aluno pertence à mesma turma da atividade
            if (matricula.TurmaId == null || matricula.TurmaId != turmaAtividade.TurmaId)
            {
                return BadRequest(new
                {
                    mensagem = "O aluno não pertence à turma dessa atividade."
                });
            }

            // Verifica inscrição duplicada
            var inscricaoExiste = await _context.MatriculasAtividades
                .AnyAsync(ma =>
                    ma.MatriculaId == matriculaId &&
                    ma.TurmaAtividadeId == dto.TurmaAtividadeId);

            if (inscricaoExiste)
                return Conflict(new
                {
                    mensagem = "O aluno já está inscrito nessa atividade."
                });

            var inscricao = new MatriculaAtividade
            {
                MatriculaId = matriculaId,
                TurmaAtividadeId = dto.TurmaAtividadeId
            };

            _context.MatriculasAtividades.Add(inscricao);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Aluno inscrito na atividade com sucesso.",
                inscricao.MatriculaAtividadeId,
                inscricao.MatriculaId,
                inscricao.TurmaAtividadeId
            });
        }

        // Remover inscrição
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

            // Preserva o histórico de frequência
            var possuiFrequencias = await _context.Frequencias
                .AnyAsync(f =>
                    f.MatriculaId == matriculaId &&
                    f.Chamada.TurmaAtividadeId == turmaAtividadeId);

            if (possuiFrequencias)
                return Conflict(new
                {
                    mensagem = "Não é possível remover a inscrição porque já existem registros de frequência para essa atividade."
                });

            _context.MatriculasAtividades.Remove(inscricao);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Inscrição removida com sucesso."
            });
        }
    }
}
