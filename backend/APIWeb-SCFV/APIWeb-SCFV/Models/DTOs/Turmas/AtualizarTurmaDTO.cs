namespace APIWeb_SCFV.Models.DTOs.Turmas
{
    public class AtualizarTurmaDTO
    {
        public string Nome { get; set; } = string.Empty;

        public int IdadeMinima { get; set; }

        public int IdadeMaxima { get; set; }

        public int? EducadorId { get; set; }
    }
}
