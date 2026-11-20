using APIWeb_SCFV.Models.Enums;

namespace APIWeb_SCFV.Models.DTOs.Usuarios
{
    public class CriarUsuarioDTO
    {
        public string Nome { get; set; } = string.Empty;
        public string Senha { get; set; } = string.Empty;
        public PerfilUsuario Perfil { get; set; }
    }
}
