namespace APIWeb_SCFV.Models.DTOs.AtribuicaoTurma
{
    public class AtribuirTurmaDTO
    {
        public int TurmaId { get; set; }
        public List<int> TurmaAtividadeIds { get; set; } = new();
    }
}
