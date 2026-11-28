using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using APIWeb_SCFV.Context;
using APIWeb_SCFV.Models.DTOs.Turmas;
using APIWeb_SCFV.Models;
using Microsoft.EntityFrameworkCore;
using APIWeb_SCFV.Models.Enums;
using Microsoft.AspNetCore.Authorization;

namespace APIWeb_SCFV.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class TurmasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TurmasController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Listar()
        {
            var turmas = await _context.Turmas.Include(t => t.Educador).Select(t => new TurmaRespostaDTO
            {
                TurmaId = t.TurmaId,
                Nome = t.Nome,
                IdadeMinima = t.IdadeMinima,
                IdadeMaxima = t.IdadeMaxima,
                EducadorId = t.EducadorId,
                NomeEducador = t.Educador != null ? t.Educador.Nome : null
            })
                .ToListAsync();

            return Ok(turmas);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> BuscarPorId(int id)
        {
            var turma = await _context.Turmas.Include(t => t.Educador).FirstOrDefaultAsync(t => t.TurmaId == id);

            if (turma == null)
                return NotFound(new { mensagem = "Turma não encontrada." });

            var resposta = new TurmaRespostaDTO
            {
                TurmaId = turma.TurmaId,
                Nome = turma.Nome,
                IdadeMinima = turma.IdadeMinima,
                IdadeMaxima = turma.IdadeMaxima,
                EducadorId = turma.EducadorId,
                NomeEducador = turma.Educador?.Nome
            };

            return Ok(resposta);
        }

        [HttpPost]
        [Authorize(Roles = "1,2,3")]
        public async Task<IActionResult> Criar(CriarTurmaDTO dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Nome))
                return BadRequest(new { mensagem = "Informe o nome da turma." });

            if (dto.IdadeMinima < 0 || dto.IdadeMaxima < dto.IdadeMinima)
            {
                return BadRequest(new
                {
                    mensagem = "Informe uma faixa etária válida."
                });
            }

            if (dto.EducadorId.HasValue)
            {
                var educadorExiste = await _context.Usuarios.AnyAsync(u => u.Id == dto.EducadorId.Value && u.Perfil == PerfilUsuario.Educador);

                if (!educadorExiste)
                    return BadRequest(new
                    {
                        mensagem = "Educador não encontrado."
                    });
            }

            var turma = new Turma
            {
                Nome = dto.Nome.Trim(),
                IdadeMinima = dto.IdadeMinima,
                IdadeMaxima = dto.IdadeMaxima,
                EducadorId = dto.EducadorId
            };

            _context.Turmas.Add(turma);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(BuscarPorId),
                new { id = turma.TurmaId },
                new { mensagem = "Turma cadastrada com sucesso.", turmaId = turma.TurmaId }
            );
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "1,2,3")]
        public async Task<IActionResult> Atualizar(int id, AtualizarTurmaDTO dto)
        {
            var turma = await _context.Turmas.FindAsync(id);

            if (turma == null)
                return NotFound(new { mensagem = "Turma não encontrada." });

            if (string.IsNullOrWhiteSpace(dto.Nome))
                return BadRequest(new { mensagem = "Informe o nome da turma." });

            if (dto.IdadeMinima < 0 ||
                dto.IdadeMaxima < dto.IdadeMinima)
            {
                return BadRequest(new
                {
                    mensagem = "Informe uma faixa etária válida."
                });
            }

            if (dto.EducadorId.HasValue)
            {
                var educadorExiste = await _context.Usuarios.AnyAsync(u => u.Id == dto.EducadorId.Value && u.Perfil == PerfilUsuario.Educador);

                if (!educadorExiste)
                    return BadRequest(new
                    {
                        mensagem = "Educador não encontrado."
                    });
            }

            turma.Nome = dto.Nome.Trim();
            turma.IdadeMinima = dto.IdadeMinima;
            turma.IdadeMaxima = dto.IdadeMaxima;
            turma.EducadorId = dto.EducadorId;

            await _context.SaveChangesAsync();

            return Ok(new { mensagem = "Turma atualizada com sucesso." });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "1,2,3")]
        public async Task<IActionResult> ExcluirTurma(int id)
        {
            var turma = await _context.Turmas.FindAsync(id);

            if (turma == null)
                return NotFound(new { mensagem = "Turma não encontrada." });

            // Não permite excluir se houver matrículas vinculadas
            bool possuiMatriculas = await _context.Matriculas
                .AnyAsync(m => m.TurmaId == id);

            if (possuiMatriculas)
            {
                return Conflict(new
                {
                    mensagem = "Não é possível excluir esta turma porque existem matrículas vinculadas a ela."
                });
            }

            // Busca as atividades associadas à turma
            var atividades = await _context.TurmasAtividades
                .Where(ta => ta.TurmaId == id)
                .ToListAsync();

            // Verifica se alguma atividade possui chamadas registradas
            var idsAtividades = atividades
                .Select(ta => ta.TurmaAtividadeId)
                .ToList();

            bool possuiChamadas = await _context.Chamadas
                .AnyAsync(c => idsAtividades.Contains(c.TurmaAtividadeId));

            if (possuiChamadas)
            {
                return Conflict(new
                {
                    mensagem = "Não é possível excluir esta turma porque existem chamadas registradas. O histórico de frequência precisa ser preservado."
                });
            }

            // Remove as atividades associadas
            _context.TurmasAtividades.RemoveRange(atividades);

            // Remove a turma
            _context.Turmas.Remove(turma);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Turma excluída com sucesso!"
            });
        }

        [HttpGet("{turmaId}/matriculas")]
        public async Task<IActionResult> ListarMatriculasDaTurma(int turmaId)
        {
            // Verificar se a turma existe
            var turmaExiste = await _context.Turmas.AnyAsync(t => t.TurmaId == turmaId);

            if (!turmaExiste)
                return NotFound("Turma não encontrada.");

            // Buscar as matrículas da turma
            var matriculas = await _context.Matriculas
                .Where(m => m.TurmaId == turmaId)
                .Select(m => new TurmaMatriculaRespostaDTO
                {
                    MatriculaId = m.MatriculaId,
                    CriancaId = m.CriancaId,
                    NomeCompleto = m.Crianca.NomeCompleto,
                    DataNascimento = m.Crianca.DataNascimento,
                    Idade = m.Crianca.Idade,
                    DataMatricula = m.DataMatricula,
                    Status = m.Status.ToString(),

                    Atividades = m.MatriculasAtividades
                        .Select(ma => new AtividadeInscritaDTO
                        {
                            TurmaAtividadeId = ma.TurmaAtividadeId,
                            AtividadeId = ma.TurmaAtividade.AtividadeId,
                            NomeAtividade = ma.TurmaAtividade.Atividade.Nome,
                            DiaSemana = ma.TurmaAtividade.DiaSemana.ToString(),
                            Periodo = ma.TurmaAtividade.Periodo.ToString(),
                            Ativa = ma.Ativa
                        })
                        .ToList()
                })
                .ToListAsync();

            return Ok(matriculas);
        }
    }
}
