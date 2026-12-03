using APIWeb_SCFV.Models.Enums;

namespace APIWeb_SCFV.Models
{
    public class Usuario
    {
        public int Id { get; set; }
        public string Nome { get; set; }
        public string Senha { get; set; }
        public PerfilUsuario Perfil { get; set; }
        public bool Ativo { get; set; } = true;
        public bool PrimeiroAcesso { get; set; } = false;
    }
}
