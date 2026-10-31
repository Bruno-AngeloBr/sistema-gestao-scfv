using APIWeb_SCFV.Models.Matriculas;

namespace APIWeb_SCFV.Models
{
    public class Frequencia
    {
        public int FrequenciaId { get; set; }
        public int ChamadaId { get; set; }
        public int MatriculaId { get; set; }
        public bool Presente { get; set; } = true;

        public Chamada Chamada { get; set; } = null!;
        public Matricula Matricula { get; set; } = null!;
    }
}
