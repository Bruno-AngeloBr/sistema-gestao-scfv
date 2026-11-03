namespace APIWeb_SCFV.Models.DTOs.Turmas
{
    public class TurmaRespostaDTO
    {
        public int TurmaId { get; set; }

        public string Nome { get; set; } = string.Empty;

        public int IdadeMinima { get; set; }

        public int IdadeMaxima { get; set; }

        public int? EducadorId { get; set; }

        public string? NomeEducador { get; set; }
    }
}
