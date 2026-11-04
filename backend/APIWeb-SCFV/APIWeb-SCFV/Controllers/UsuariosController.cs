using APIWeb_SCFV.Context;
using APIWeb_SCFV.Models.Enums;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace APIWeb_SCFV.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsuariosController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("educadores")]
        public async Task<IActionResult> ListarEducadores()
        {
            var educadores = await _context.Usuarios
                .Where(u => u.Perfil == PerfilUsuario.Educador)
                .Select(u => new
                {
                    u.Id,
                    u.Nome
                })
                .OrderBy(u => u.Nome)
                .ToListAsync();

            return Ok(educadores);
        }
    }
}
