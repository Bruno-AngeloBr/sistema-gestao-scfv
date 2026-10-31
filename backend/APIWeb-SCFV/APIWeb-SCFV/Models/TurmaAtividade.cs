using APIWeb_SCFV.Models.Enums;

namespace APIWeb_SCFV.Models
{
    public class TurmaAtividade
    {
        public int TurmaAtividadeId { get; set; }
        public int TurmaId { get; set; } 
        public int AtividadeId { get; set; }
        public DiaSemana DiaSemana { get; set; }
        public Periodo Periodo { get; set; }

        public Turma Turma { get; set; } = null!;
        public Atividade Atividade { get; set; } = null!;

        public List<MatriculaAtividade> MatriculasAtividades { get; set; } = new();
        public List<Chamada> Chamadas { get; set; } = new();
    }
}
