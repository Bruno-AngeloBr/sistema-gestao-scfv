using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using APIWeb_SCFV.Context;
using APIWeb_SCFV.Models.DTOs.Evolucoes;
using APIWeb_SCFV.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace APIWeb_SCFV.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "1,2,3")]
    public class EvolucoesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EvolucoesController(AppDbContext context)
        {
            _context = context;
        }

        // Registrar evolução
        [HttpPost]
        public async Task<IActionResult> Registrar(
            [FromBody] CriarEvolucaoDTO dto)
        {
            if (dto.CriancaId <= 0)
                return BadRequest("Criança inválida.");

            if (string.IsNullOrWhiteSpace(dto.Registro))
                return BadRequest("O registro de evolução é obrigatório.");

            // Obter o ID do usuário autenticado pelo JWT
            var usuarioIdTexto = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            if (!int.TryParse(usuarioIdTexto, out int usuarioId))
                return Unauthorized("Usuário não identificado.");

            var criancaExiste = await _context.Criancas
                .AnyAsync(c => c.CriancaId == dto.CriancaId);

            if (!criancaExiste)
                return NotFound("Criança não encontrada.");

            var evolucao = new Evolucao
            {
                CriancaId = dto.CriancaId,
                UsuarioId = usuarioId,
                DataRegistro = DateTime.Now,
                Registro = dto.Registro.Trim()
            };

            _context.Evolucoes.Add(evolucao);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Evolução registrada com sucesso.",
                evolucaoId = evolucao.EvolucaoId
            });
        }

        // Consultar histórico de evolução de uma criança
        [HttpGet("crianca/{criancaId}")]
        public async Task<IActionResult> ConsultarHistorico(int criancaId)
        {
            var criancaExiste = await _context.Criancas
                .AnyAsync(c => c.CriancaId == criancaId);

            if (!criancaExiste)
                return NotFound("Criança não encontrada.");

            var evolucoes = await _context.Evolucoes
                .AsNoTracking()
                .Where(e => e.CriancaId == criancaId)
                .OrderByDescending(e => e.DataRegistro)
                .Select(e => new EvolucaoRespostaDTO
                {
                    EvolucaoId = e.EvolucaoId,
                    CriancaId = e.CriancaId,
                    NomeCrianca = e.Crianca.NomeCompleto,
                    UsuarioId = e.UsuarioId,
                    NomeUsuario = e.Usuario.Nome,
                    DataRegistro = e.DataRegistro,
                    Registro = e.Registro
                })
                .ToListAsync();

            return Ok(evolucoes);
        }

        // Excluir registro de evolução
        [HttpDelete("{evolucaoId}")]
        public async Task<IActionResult> Excluir(int evolucaoId)
        {
            var evolucao = await _context.Evolucoes
                .FirstOrDefaultAsync(e => e.EvolucaoId == evolucaoId);

            if (evolucao == null)
                return NotFound("Registro de evolução não encontrado.");

            _context.Evolucoes.Remove(evolucao);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Registro de evolução excluído com sucesso."
            });
        }
    }
}
