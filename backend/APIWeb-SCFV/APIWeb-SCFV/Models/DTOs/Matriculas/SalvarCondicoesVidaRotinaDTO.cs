namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class SalvarCondicoesVidaRotinaDTO
    {
        public bool TipoMoradiaPropria { get; set; }
        public bool TipoMoradiaAlugada { get; set; }
        public bool TipoMoradiaCedida { get; set; }
        public int NumeroDeComodos { get; set; }

        public string DescricaoRotinaDiaria { get; set; } = string.Empty;
        public string ComQuemFicaForaDaEscola { get; set; } = string.Empty;

        public bool DificuldadeFamiliaFinanceira { get; set; }
        public bool DificuldadeFamiliaMoradia { get; set; }
        public bool DificuldadeFamiliaAlimentacao { get; set; }
        public bool DificuldadeFamiliaAcessoServicos { get; set; }
        public string? DificuldadeFamiliaOutro { get; set; }

        public string FamiliaPossuiRedeApoio { get; set; } = string.Empty;

        public bool PossuiMatriculaEscola { get; set; }
        public string? NomeEscola { get; set; }
        public string? AnoSerie { get; set; }
        public string? Turno { get; set; }
        public bool FrequentaEscolaRegularmente { get; set; }
        public bool ApresentouFaltasFrequentes { get; set; }
        public string? DescricaoMotivo { get; set; }

        public string DescricaoDificuldadeAprendizagem { get; set; } = string.Empty;
        public string DescricaoProblemaComportamento { get; set; } = string.Empty;
        public string DescricaoEscolaJaAcionouPais { get; set; } = string.Empty;
        public string RelacaoColegasProfessores { get; set; } = string.Empty;
    }
}
