namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class SalvarChecklistTecnicoDTO
    {
        public bool ViolacaoDireitos { get; set; }
        public bool Negligencia { get; set; }
        public bool Violencia { get; set; }
        public bool Abandono { get; set; }

        public bool BaixaFrequenciaEscolar { get; set; }
        public bool VulnerabilidadeSocioEconomica { get; set; }
        public bool ConflitosFamiliares { get; set; }
        public bool SobrecargaResponsavel { get; set; }

        public bool DificuldadeSocializacao { get; set; }
        public bool ProblemasComportamento { get; set; }
        public bool PoucaParticipacaoFamiliar { get; set; }

        public string ClassificacaoTecnica { get; set; } = string.Empty;
        public string EncaminhamentoSugerido { get; set; } = string.Empty;
        public string ObservacaoTecnica { get; set; } = string.Empty;
    }
}
