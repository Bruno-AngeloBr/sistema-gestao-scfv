using APIWeb_SCFV.Models.Enums;
using APIWeb_SCFV.Models.Matriculas;

namespace APIWeb_SCFV.Models
{
    public class MatriculaAtividade
    {
        public int MatriculaAtividadeId { get; set; }
        public int MatriculaId { get; set; }
        public int TurmaAtividadeId { get; set; }

        public Matricula Matricula { get; set; }
        public TurmaAtividade TurmaAtividade { get; set; } = null!;
    }
}
