using APIWeb_SCFV.Context;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using APIWeb_SCFV.Models.DTOs;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;

namespace APIWeb_SCFV.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthController(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        [HttpPost("login")]
        public IActionResult Login(LoginDTO login)  
        {
            var usuario = _context.Usuarios
                .FirstOrDefault(u => u.Nome == login.Nome && u.Senha == login.Senha && u.Ativo);

            if (usuario == null)
            {
                return Unauthorized(new
                {
                    mensagem = "Usuário ou senha inválidos."
                });
            }

            if (usuario.PrimeiroAcesso)
            {
                return BadRequest(new
                {
                    primeiroAcesso = true,
                    mensagem = "Sua senha ainda é temporária. Utilize a opção Primeiro acesso para cadastrar sua senha pessoal."
                });
            }

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, usuario.Id.ToString()),
                new Claim(ClaimTypes.Name, usuario.Nome),
                new Claim(ClaimTypes.Role, ((int)usuario.Perfil).ToString())
            };

            var key = new SymmetricSecurityKey(
                System.Text.Encoding.UTF8.GetBytes(
                    _configuration["Jwt:Key"]!
                )
            );

            var credentials = new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256
            );

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(2),
                signingCredentials: credentials
            );

            var tokenString = new JwtSecurityTokenHandler()
                .WriteToken(token);

            return Ok(new
            {
                token = tokenString,
                usuario.Id,
                usuario.Nome,
                usuario.Perfil
            });
        }

        [HttpPost("primeiro-acesso")]
        public IActionResult PrimeiroAcesso(PrimeiroAcessoDTO dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Nome) ||
                string.IsNullOrWhiteSpace(dto.SenhaTemporaria) ||
                string.IsNullOrWhiteSpace(dto.NovaSenha) ||
                string.IsNullOrWhiteSpace(dto.ConfirmarSenha))
            {
                return BadRequest(new
                {
                    mensagem = "Todos os campos são obrigatórios."
                });
            }

            var usuario = _context.Usuarios
                .FirstOrDefault(u => u.Nome == dto.Nome.Trim() && u.Ativo);

            if (usuario == null)
            {
                return Unauthorized(new
                {
                    mensagem = "Usuário ou senha temporária inválidos."
                });
            }

            if (!usuario.PrimeiroAcesso)
            {
                return BadRequest(new
                {
                    mensagem = "Este usuário não precisa realizar o primeiro acesso."
                });
            }

            if (usuario.Senha != dto.SenhaTemporaria)
            {
                return Unauthorized(new
                {
                    mensagem = "Usuário ou senha temporária inválidos."
                });
            }

            if (dto.NovaSenha != dto.ConfirmarSenha)
            {
                return BadRequest(new
                {
                    mensagem = "A confirmação da senha não corresponde."
                });
            }

            if (dto.NovaSenha.Length < 6)
            {
                return BadRequest(new
                {
                    mensagem = "A nova senha deve ter pelo menos 6 caracteres."
                });
            }

            usuario.Senha = dto.NovaSenha;
            usuario.PrimeiroAcesso = false;

            _context.SaveChanges();

            return Ok(new
            {
                mensagem = "Senha cadastrada com sucesso! Agora você já pode entrar no sistema."
            });
        }
    }
}
