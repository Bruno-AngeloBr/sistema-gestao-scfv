namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class SalvarDesenvolvimentoComportamentoDTO
    {
        public string DescricaoGeral { get; set; } = string.Empty;
        public bool ExpressaSentimentoComFacilidade { get; set; }

        public bool TimidezExcessiva { get; set; }
        public bool Agressividade { get; set; }
        public bool Isolamento { get; set; }
        public bool Agitacao { get; set; }
        public bool Ansiedade { get; set; }
        public string? ApresentaOutros { get; set; }

        public string PossuiMudancasRecentes { get; set; } = string.Empty;
        public string ComoReageRegras { get; set; } = string.Empty;
        public string RelacaoComResponsaveis { get; set; } = string.Empty;
        public string PossuiMomentosFamilia { get; set; } = string.Empty;
        public string PossuiConflitosFrequentes { get; set; } = string.Empty;

        public bool FamiliaPossuiSituacaoRuimRecente { get; set; }
        public bool HouveViolenciaDomestica { get; set; }
        public bool HouveNegligencia { get; set; }
        public bool HouveTrabalhoInfantil { get; set; }
        public bool HouveSeparacoesConflituosas { get; set; }
        public bool HouveUsoDeDrogasAlcool { get; set; }
        public bool HouveReclusosEgressosDaPrisao { get; set; }
        public string? HouveOutros { get; set; }

        public bool FamiliaFoiAcompanhada { get; set; }
        public bool CRAS { get; set; }
        public bool CREAS { get; set; }
        public bool ConselhoTutelar { get; set; }
        public bool Saude { get; set; }
        public string? AcompanhadaOutros { get; set; }

        public string InformacaoImportante { get; set; } = string.Empty;
    }
}
