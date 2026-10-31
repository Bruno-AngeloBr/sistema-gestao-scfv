namespace APIWeb_SCFV.Models
{
    public class Chamada
    {
        public int ChamadaId { get; set; }
        public int TurmaAtividadeId { get; set; }
        public DateTime Data { get; set; }

        public TurmaAtividade TurmaAtividade { get; set; } = null!;
        public List<Frequencia> Frequencias { get; set; } = new();
    }
}
