using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using APIWeb_SCFV.Context;
using Microsoft.AspNetCore.Authorization;

namespace APIWeb_SCFV.Controllers
{
    [Authorize(Roles = "1,2,3")]
    [Route("api/[controller]")]
    [ApiController]
    public class AtividadesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AtividadesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Listar()
        {
            var atividades = await _context.Atividades
                .OrderBy(a => a.Nome)
                .Select(a => new
                {
                    a.AtividadeId,
                    a.Nome
                })
                .ToListAsync();

            return Ok(atividades);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> BuscarPorId(int id)
        {
            var atividade = await _context.Atividades
                .Where(a => a.AtividadeId == id)
                .Select(a => new
                {
                    a.AtividadeId,
                    a.Nome
                })
                .FirstOrDefaultAsync();

            if (atividade == null)
                return NotFound(new { mensagem = "Atividade não encontrada." });

            return Ok(atividade);
        }
    }
}
