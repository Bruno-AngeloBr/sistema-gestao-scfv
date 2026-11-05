namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class HistoricoFrequenciaDTO
    {
        public int FrequenciaId { get; set; }
        public int ChamadaId { get; set; }
        public DateTime Data { get; set; }

        public string NomeTurma { get; set; }
        public string NomeAtividade { get; set; }
        public string DiaSemana { get; set; }
        public string Periodo { get; set; }

        public bool Presente { get; set; }
    }
}
