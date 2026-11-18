using APIWeb_SCFV.Models.Enums;

namespace APIWeb_SCFV.Models.Matriculas
{
    public class Matricula
    {
        public int MatriculaId { get; set; }
        public int CriancaId { get; set; }
        public DateTime DataMatricula { get; set; }
        public StatusMatricula Status { get; set; }
        public int? TurmaId { get; set; }

        // Para futuro desligamento
        public DateTime? DataDesligamento { get; set; }
        public string? MotivoDesligamento { get; set; }

        public Crianca Crianca { get; set; } = null;
        public Identificacao? Identificacao { get; set; }
        public Saude? Saude { get; set; }
        public ComposicaoFamiliar? ComposicaoFamiliar { get; set; }
        public CondicoesVidaRotina? CondicoesVidaRotina { get; set; }
        public DesenvolvimentoComportamento? DesenvolvimentoComportamento { get; set; }
        public Expectativa? Expectativa { get; set; }
        public ChecklistTecnico? ChecklistTecnico { get; set; }
        public List<MatriculaAtividade> MatriculasAtividades { get; set; } = new();
        public Turma? Turma { get; set; }
    }
}
