namespace APIWeb_SCFV.Models.DTOs.Evolucoes
{
    public class EvolucaoRespostaDTO
    {
        public int EvolucaoId { get; set; }
        public int CriancaId { get; set; }
        public string NomeCrianca { get; set; } = string.Empty;
        public int UsuarioId { get; set; }
        public string NomeUsuario { get; set; } = string.Empty;
        public DateTime DataRegistro { get; set; }
        public string Registro { get; set; } = string.Empty;
    }
}
