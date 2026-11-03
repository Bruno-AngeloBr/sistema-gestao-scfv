using APIWeb_SCFV.Models.Enums;

namespace APIWeb_SCFV.Models.DTOs.TurmaAtividades
{
    public class CriarTurmaAtividadeDTO
    {
        public int AtividadeId { get; set; }
        public DiaSemana DiaSemana { get; set; }
        public Periodo Periodo { get; set; }
    }
}
