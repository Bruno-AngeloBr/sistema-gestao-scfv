using APIWeb_SCFV.Models.Matriculas;

namespace APIWeb_SCFV.Models
{
    public class Evolucao
    {
        public int EvolucaoId { get; set; }

        public int CriancaId { get; set; }
        public Crianca Crianca { get; set; } = null!;

        public int UsuarioId { get; set; }
        public Usuario Usuario { get; set; } = null!;

        public DateTime DataRegistro { get; set; }

        public string Registro { get; set; } = string.Empty;
    }
}
