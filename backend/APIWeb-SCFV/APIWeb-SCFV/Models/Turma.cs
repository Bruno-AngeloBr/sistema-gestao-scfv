using APIWeb_SCFV.Models.Matriculas;

namespace APIWeb_SCFV.Models
{
    public class Turma
    {
        public int TurmaId { get; set; }
        public string Nome { get; set; }

        public int IdadeMinima { get; set; }
        public int IdadeMaxima { get; set; }

        public int? EducadorId { get; set; }
        public Usuario? Educador { get; set; }

        public List<Matricula> Matriculas { get; set; } = new();
        public List<TurmaAtividade> TurmasAtividades { get; set; } = new();
    }
}
