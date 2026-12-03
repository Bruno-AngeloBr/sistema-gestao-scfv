namespace APIWeb_SCFV.Models.Matriculas
{
    public class Expectativa
    {
        public int ExpectativaId { get; set; }

        // FK para Matricula
        public int MatriculaId { get; set; }
        public Matricula Matricula { get; set; } = null!;

        public string? PorqueDaInscricao { get; set; }
        public string? ExpectativaDeDesenvolvimento { get; set; }

        public bool DisponibilidadeReunioesAtividades { get; set; }
        public bool PrefereWhatsapp { get; set; }
        public bool PrefereLigacao { get; set; }
        public bool PrefereRecado { get; set; }

        public string? DificuldadeParaParticipar { get; set; }

        public string? PossuiOutraAtividade { get; set; }
        public bool ABDA { get; set; }
        public bool Robotica { get; set; }
        public string? AtividadeOutros { get; set; }
        public string? DiasDaSemana { get; set; }
        public string? Horario { get; set; }

        public bool ManterDadosAtualizados { get; set; }
        public bool InformarAusenciasDesistencia { get; set; }
        public bool ParticiparAtividadesPropostas { get; set; }
        public bool RespeitarNormasServico { get; set; }
    }
}
