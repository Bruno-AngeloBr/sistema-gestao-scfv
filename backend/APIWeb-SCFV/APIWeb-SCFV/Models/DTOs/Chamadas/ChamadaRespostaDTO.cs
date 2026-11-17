namespace APIWeb_SCFV.Models.DTOs.Chamadas
{
    public class ChamadaRespostaDTO
    {
        public int ChamadaId { get; set; }
        public int TurmaAtividadeId { get; set; }
        public string NomeTurma { get; set; }
        public string NomeAtividade { get; set; }
        public string DiaSemana { get; set; }
        public string Periodo { get; set; }
        public DateTime Data { get; set; }

        public List<FrequenciaRespostaDTO> Frequencias { get; set; } = new();
    }

    public class FrequenciaRespostaDTO
    {
        public int FrequenciaId { get; set; }
        public int MatriculaId { get; set; }
        public int CriancaId { get; set; }
        public string NomeCompleto { get; set; }
        public bool Presente { get; set; }
        public bool InscricaoAtiva { get; set; }
    }
}
