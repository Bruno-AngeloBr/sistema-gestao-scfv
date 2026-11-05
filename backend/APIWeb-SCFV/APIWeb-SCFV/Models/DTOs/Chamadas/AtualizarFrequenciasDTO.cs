namespace APIWeb_SCFV.Models.DTOs.Chamadas
{
    public class AtualizarFrequenciasDTO
    {
        public List<FrequenciaAtualizacaoDTO> Frequencias { get; set; } = new();
    }

    public class FrequenciaAtualizacaoDTO
    {
        public int FrequenciaId { get; set; }
        public bool Presente { get; set; }
    }
}
