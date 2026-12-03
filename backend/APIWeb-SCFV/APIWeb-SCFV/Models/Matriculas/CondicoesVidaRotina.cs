namespace APIWeb_SCFV.Models.Matriculas
{
    public class CondicoesVidaRotina
    {
        public int CondicoesVidaRotinaId { get; set; }

        // FK para Matricula
        public int MatriculaId { get; set; }
        public Matricula Matricula { get; set; } = null!;

        public bool TipoMoradiaPropria {  get; set; }
        public bool TipoMoradiaAlugada { get; set; }
        public bool TipoMoradiaCedida { get; set; }
        public int? NumeroDeComodos { get; set; }

        public string? DescricaoRotinaDiaria { get; set; }
        public string? ComQuemFicaForaDaEscola { get; set; }
        public bool DificuldadeFamiliaFinanceira { get; set; }
        public bool DificuldadeFamiliaMoradia { get; set; }
        public bool DificuldadeFamiliaAlimentacao { get; set; }
        public bool DificuldadeFamiliaAcessoServicos { get; set; }
        public string? DificuldadeFamiliaOutro { get; set; }

        public string? FamiliaPossuiRedeApoio { get; set; }

        public bool PossuiMatriculaEscola { get; set; }
        public string? NomeEscola { get; set; }
        public string? AnoSerie { get; set; }
        public string? Turno { get; set; }
        public bool FrequentaEscolaRegularmente { get; set; }
        public bool ApresentouFaltasFrequentes { get; set; }
        public string? DescricaoMotivo { get; set; }
        public string? DescricaoDificuldadeAprendizagem { get; set; }
        public string? DescricaoProblemaComportamento { get; set; }
        public string? DescricaoEscolaJaAcionouPais { get; set; }
        public string? RelacaoColegasProfessores { get; set; }
    }
}
