namespace APIWeb_SCFV.Models.Matriculas
{
    public class ComposicaoFamiliar
    {
        public int ComposicaoFamiliarId { get; set; }

        // FK para Matricula
        public int MatriculaId { get; set; }
        public Matricula Matricula { get; set; } = null!;

        public List<Familiar> Familiares { get; set; } = new();
        public string? DescricaoOrganizacaoFamilia { get; set; }
        public string? OutrasPessoasQueAuxiliam { get; set; }
        public string? MembrosEmSituacaoDeDificuldade { get; set; }
    }
}
