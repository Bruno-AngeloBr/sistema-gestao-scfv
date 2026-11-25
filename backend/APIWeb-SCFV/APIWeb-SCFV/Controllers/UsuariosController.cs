using APIWeb_SCFV.Context;
using APIWeb_SCFV.Models.Enums;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using APIWeb_SCFV.Models.DTOs.Usuarios;
using APIWeb_SCFV.Models;
using Microsoft.AspNetCore.Authorization;

namespace APIWeb_SCFV.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsuariosController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "1,2,3")]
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

        [Authorize(Roles = "1")]
        [HttpPost]
        public async Task<ActionResult> CriarUsuario([FromBody] CriarUsuarioDTO dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Nome) || string.IsNullOrWhiteSpace(dto.Senha))
            {
                return BadRequest("Nome e senha são obrigatórios.");
            }

            if (!Enum.IsDefined(typeof(PerfilUsuario), dto.Perfil))
            {
                return BadRequest("Perfil de usuário inválido.");
            }

            var nomeExiste = await _context.Usuarios.AnyAsync(u => u.Nome == dto.Nome.Trim());

            if (nomeExiste)
            {
                return BadRequest("Já existe um usuário com esse nome.");
            }

            var usuario = new Usuario
            {
                Nome = dto.Nome,
                Senha = dto.Senha,
                Perfil = dto.Perfil
            };

            _context.Usuarios.Add(usuario);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Usuário cadastrado com sucesso!",
                usuarioId = usuario.Id
            });
        }

        [Authorize(Roles = "1")]
        [HttpGet]
        public async Task<IActionResult> ListarUsuarios()
        {
            var usuarios = await _context.Usuarios
                .Select(u => new
                {
                    u.Id,
                    u.Nome,
                    Perfil = u.Perfil.ToString(),
                    u.Ativo
                })
                .OrderBy(u => u.Nome)
                .ToListAsync();

            return Ok(usuarios);
        }

        [Authorize(Roles = "1")]
        [HttpPut("{id}/status")]
        public async Task<ActionResult> AlterarStatus(int id)
        {
            var usuario = await _context.Usuarios.FirstOrDefaultAsync(u => u.Id == id);

            if (usuario == null)
            {
                return NotFound("Usuário não encontrado.");
            }

            usuario.Ativo = !usuario.Ativo;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = usuario.Ativo
                ? "Usuário reativado com sucesso!"
                : "Usuário desativado com sucesso!",
                usuario.Ativo
            });
        }
    }
}
