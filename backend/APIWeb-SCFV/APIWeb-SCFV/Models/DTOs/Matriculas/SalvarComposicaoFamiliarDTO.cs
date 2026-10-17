namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class SalvarComposicaoFamiliarDTO
    {
        public string DescricaoOrganizacaoFamilia { get; set; } = string.Empty;
        public string OutrasPessoasQueAuxiliam { get; set; } = string.Empty;
        public string MembrosEmSituacaoDeDificuldade { get; set; } = string.Empty;
        public List<FamiliarDTO> Familiares { get; set; } = new();
    }

    public class FamiliarDTO
    {
        public string Nome { get; set; } = string.Empty;
        public string Vinculo { get; set; } = string.Empty;
        public int Idade { get; set; }
        public string Escolaridade { get; set; } = string.Empty;
    }
}
