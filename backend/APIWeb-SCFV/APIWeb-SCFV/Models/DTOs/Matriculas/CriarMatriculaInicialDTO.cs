
namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class CriarMatriculaInicialDTO
    {
        public CriancaInicialDTO Crianca { get; set; } = new();

        public IdentificacaoInicialDTO Identificacao { get; set; } = new();
    }

    public class CriancaInicialDTO
    {
        public string NomeCompleto { get; set; } = string.Empty;

        public DateTime DataNascimento { get; set; }

        public string? Sexo { get; set; }

        public string? RG { get; set; }

        public string? CPF { get; set; }
    }

    public class IdentificacaoInicialDTO
    {
        public string Endereco { get; set; } = string.Empty;

        public string Bairro { get; set; } = string.Empty;

        public bool PossuiNecessidade { get; set; }

        public string? DescricaoNecessidade { get; set; }

        public string NomeDoResponsavel1 { get; set; } = string.Empty;

        public string GrauParentescoResponsavel1 { get; set; } = string.Empty;

        public string TelefoneDoResponsavel1 { get; set; } = string.Empty;

        public string RGResponsavel1 { get; set; } = string.Empty;

        public string CPFResponsavel1 { get; set; } = string.Empty;

        public string ProfissaoResponsavel1 { get; set; } = string.Empty;

        public string LocalDeTrabalhoResponsavel1 { get; set; } = string.Empty;

        public double RendaMensalResponsavel1 { get; set; }

        public string? NomeDoResponsavel2 { get; set; }

        public string? GrauParentescoResponsavel2 { get; set; }

        public string? TelefoneDoResponsavel2 { get; set; }

        public string? RGResponsavel2 { get; set; }

        public string? CPFResponsavel2 { get; set; }

        public string? ProfissaoResponsavel2 { get; set; }

        public string? LocalDeTrabalhoResponsavel2 { get; set; }

        public double? RendaMensalResponsavel2 { get; set; }

        public string PrincipalResponsavelDiaADia { get; set; } = string.Empty;

        public int NumeroNIS { get; set; }

        public bool RecebeBeneficios { get; set; }

        public bool BolsaFamilia { get; set; }

        public bool BPC { get; set; }

        public bool AuxilioBrasil { get; set; }

        public bool Outros { get; set; }

        public double ValorBeneficio { get; set; }
    }
}
