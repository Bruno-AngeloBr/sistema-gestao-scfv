using APIWeb_SCFV.Context;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using APIWeb_SCFV.Models.DTOs;

namespace APIWeb_SCFV.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public IActionResult Login(LoginDTO login)
        {
            var usuario = _context.Usuarios
                .FirstOrDefault(u => u.Nome == login.Nome && u.Senha == login.Senha);

            if (usuario == null)
            {
                return Unauthorized(new
                {
                    mensagem = "Usuário ou senha inválidos."
                });
            }

            return Ok(new
            {
                usuario.Id,
                usuario.Nome,
                usuario.Perfil
            });
        }
    }
}
