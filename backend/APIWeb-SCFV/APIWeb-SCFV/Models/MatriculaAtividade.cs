using APIWeb_SCFV.Models.Matriculas;

namespace APIWeb_SCFV.Models
{
    public class MatriculaAtividade
    {
        public int MatriculaAtividadeId { get; set; }
        public int MatriculaId { get; set; }
        public int TurmaAtividadeId { get; set; }

        public bool Ativa { get; set; } = true;

        public Matricula Matricula { get; set; } = null!;
        public TurmaAtividade TurmaAtividade { get; set; } = null!;
    }
}
