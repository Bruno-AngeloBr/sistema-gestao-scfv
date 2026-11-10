namespace APIWeb_SCFV.Models.DTOs.Turmas
{
    public class TurmaMatriculaRespostaDTO
    {
        public int MatriculaId { get; set; }
        public int CriancaId { get; set; }
        public string NomeCompleto { get; set; }
        public DateTime DataNascimento { get; set; }
        public int Idade { get; set; }
        public DateTime DataMatricula { get; set; }
        public string Status { get; set; }

        public List<AtividadeInscritaDTO> Atividades { get; set; } = new();
    }

    public class AtividadeInscritaDTO
    {
        public int TurmaAtividadeId { get; set; }
        public int AtividadeId { get; set; }
        public string NomeAtividade { get; set; }
        public string DiaSemana { get; set; }
        public string Periodo { get; set; }
        public bool Ativa { get; set; }
    }
}
