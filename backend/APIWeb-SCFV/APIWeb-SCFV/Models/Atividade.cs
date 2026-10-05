using APIWeb_SCFV.Models.Matriculas;

namespace APIWeb_SCFV.Models
{
    public class Atividade
    {
        public int AtividadeId { get; set; }
        public string Nome { get; set; }
        public List<MatriculaAtividade> MatriculasAtividades { get; set; } = new();
    }
}
