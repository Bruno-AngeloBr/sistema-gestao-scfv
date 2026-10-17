namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class SalvarSaudeDTO
    {
        public bool PossuiAlergia { get; set; }
        public string? DescricaoAlergia { get; set; }

        public bool UsaMedicacaoContinua { get; set; }
        public string? DescricaoMedicacao { get; set; }

        public bool PossuiCondicaoSaude { get; set; }
        public string? DescricaoCondicaoSaude { get; set; }

        public bool TeveInternacao { get; set; }
        public string? DescricaoInternacao { get; set; }

        public bool AcompanhamentoPsicologo { get; set; }
        public bool AcompanhamentoPsiquiatra { get; set; }
        public bool AcompanhamentoNeurologista { get; set; }
        public string? OutroAcompanhamento { get; set; }

        public bool PossuiLaudoDiagnostico { get; set; }
        public bool TDAH { get; set; }
        public bool TEA { get; set; }
        public bool DI { get; set; }
        public bool TOC { get; set; }
        public string? OutroDiagnostico { get; set; }

        public string? OrientacoesEspecificas { get; set; }
    }
}
