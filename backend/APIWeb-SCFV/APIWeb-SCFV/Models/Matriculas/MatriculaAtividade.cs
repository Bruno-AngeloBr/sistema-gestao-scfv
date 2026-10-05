using APIWeb_SCFV.Models.Enums;

namespace APIWeb_SCFV.Models.Matriculas
{
    public class MatriculaAtividade
    {
        public int MatriculaAtividadeId { get; set; }

        public int MatriculaId { get; set; }
        public Matricula Matricula { get; set; }

        public int AtividadeId { get; set; }
        public Atividade Atividade { get; set; }

        public PeriodoAtividade Periodo { get; set; }
    }
}
