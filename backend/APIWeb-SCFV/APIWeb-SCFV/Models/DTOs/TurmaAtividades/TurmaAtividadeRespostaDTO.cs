using APIWeb_SCFV.Models.Enums;

namespace APIWeb_SCFV.Models.DTOs.TurmaAtividades
{
    public class TurmaAtividadeRespostaDTO
    {
        public int TurmaAtividadeId { get; set; }
        public int TurmaId { get; set; }
        public int AtividadeId { get; set; }
        public string NomeAtividade { get; set; } = string.Empty;
        public DiaSemana DiaSemana { get; set; }
        public Periodo Periodo { get; set; }
    }
}
