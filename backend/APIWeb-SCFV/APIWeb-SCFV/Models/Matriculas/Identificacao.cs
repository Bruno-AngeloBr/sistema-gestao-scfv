namespace APIWeb_SCFV.Models.Matriculas
{
    public class Identificacao
    {
        public int IdentificacaoId { get; set; }

        // FK para Matricula
        public int MatriculaId { get; set; }
        public Matricula Matricula { get; set; }

        // Endereço
        public string Endereco { get; set; }
        public string Bairro { get; set; }
        public string TurmaSCFV { get; set; }

        // Necessidade
        public bool PossuiNecessidade { get; set; }
        public string? DescricaoNecessidade { get; set; }

        // Dados dos responsáveis
        // Responsável principal
        public string NomeDoResponsavel1 { get; set; }
        public string GrauParentescoResponsavel1 { get; set; }
        public string TelefoneDoResponsavel1 { get; set; }
        public string RGResponsavel1 { get; set; }
        public string CPFResponsavel1 { get; set; }
        public string ProfissaoResponsavel1 { get; set; }
        public string LocalDeTrabalhoResponsavel1 { get; set; }
        public double RendaMensalResponsavel1 { get; set; }

        // 2º Responsável
        public string? NomeDoResponsavel2 { get; set; }
        public string? GrauParentescoResponsavel2 { get; set; }
        public string? TelefoneDoResponsavel2 { get; set; }
        public string? RGResponsavel2 { get; set; }
        public string? CPFResponsavel2 { get; set; }
        public string? ProfissaoResponsavel2 { get; set; }
        public string? LocalDeTrabalhoResponsavel2 { get; set; }
        public double? RendaMensalResponsavel2 { get; set; }

        public string PrincipalResponsavelDiaADia { get; set; }

        // Cadastro social (CadÚnico)
        public int NumeroNIS { get; set; }

        public bool RecebeBeneficios { get; set; }
        public bool BolsaFamilia { get; set; }
        public bool BPC { get; set; }
        public bool AuxilioBrasil { get; set; }
        public bool Outros { get; set; }
        public double ValorBeneficio { get; set; }
    }
}
