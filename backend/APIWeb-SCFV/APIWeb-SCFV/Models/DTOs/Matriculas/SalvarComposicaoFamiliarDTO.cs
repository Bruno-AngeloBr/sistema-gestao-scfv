namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class SalvarComposicaoFamiliarDTO
    {
        public string? DescricaoOrganizacaoFamilia { get; set; }
        public string? OutrasPessoasQueAuxiliam { get; set; }
        public string? MembrosEmSituacaoDeDificuldade { get; set; }
        public List<FamiliarDTO> Familiares { get; set; } = new();
    }

    public class FamiliarDTO
    {
        public string? Nome { get; set; }
        public string? Vinculo { get; set; }
        public int Idade { get; set; }
        public string? Escolaridade { get; set; }
    }
}
