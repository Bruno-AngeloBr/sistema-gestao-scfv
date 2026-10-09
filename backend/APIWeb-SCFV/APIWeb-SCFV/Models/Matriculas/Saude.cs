namespace APIWeb_SCFV.Models.Matriculas
{
    public class Saude
    {
        public int SaudeId { get; set; }

        // FK para Matricula
        public int MatriculaId { get; set; }
        public Matricula Matricula { get; set; } = null!;


        // Alergia
        public bool PossuiAlergia { get; set; }
        public string? DescricaoAlergia { get; set; }


        // Medicação contínua
        public bool UsaMedicacaoContinua { get; set; }
        public string? DescricaoMedicacao { get; set; }


        // Condição de saúde
        public bool PossuiCondicaoSaude { get; set; }
        public string? DescricaoCondicaoSaude { get; set; }


        // Internação
        public bool TeveInternacao { get; set; }
        public string? DescricaoInternacao { get; set; }


        // Acompanhamentos
        public bool AcompanhamentoPsicologo { get; set; }
        public bool AcompanhamentoPsiquiatra { get; set; }
        public bool AcompanhamentoNeurologista { get; set; }
        public string? OutroAcompanhamento { get; set; }


        // Diagnóstico
        public bool PossuiLaudoDiagnostico { get; set; }
        public bool TDAH { get; set; }
        public bool TEA { get; set; }
        public bool DI { get; set; }
        public bool TOC { get; set; }
        public string? OutroDiagnostico { get; set; }


        // Orientações
        public string? OrientacoesEspecificas { get; set; }
    }
}
