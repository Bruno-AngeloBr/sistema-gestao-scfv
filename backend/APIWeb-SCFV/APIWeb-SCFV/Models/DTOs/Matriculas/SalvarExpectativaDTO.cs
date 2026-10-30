namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class SalvarExpectativaDTO
    {
        public string PorqueDaInscricao { get; set; } = string.Empty;

        public string ExpectativaDeDesenvolvimento { get; set; } = string.Empty;

        public bool DisponibilidadeReunioesAtividades { get; set; }
        public bool PrefereWhatsapp { get; set; }
        public bool PrefereLigacao { get; set; }
        public bool PrefereRecado { get; set; }

        public string DificuldadeParaParticipar { get; set; } = string.Empty;

        public string PossuiOutraAtividade { get; set; } = string.Empty;
        public bool ABDA { get; set; }
        public bool Robotica { get; set; }
        public string? AtividadeOutros { get; set; }
        public string DiasDaSemana { get; set; } = string.Empty;
        public string Horario { get; set; } = string.Empty;

        public bool ManterDadosAtualizados { get; set; }
        public bool InformarAusenciasDesistencia { get; set; }
        public bool ParticiparAtividadesPropostas { get; set; }
        public bool RespeitarNormasServico { get; set; }
    }
}
