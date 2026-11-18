namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class EncerrarMatriculaDTO
    {
        public DateTime DataDesligamento { get; set; }
        public string MotivoDesligamento { get; set; } = string.Empty;
    }
}
