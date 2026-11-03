namespace APIWeb_SCFV.Models.DTOs.Matriculas
{
    public class MatriculaSemTurmaRespostaDTO
    {
        public int MatriculaId { get; set; }
        public int CriancaId { get; set; }
        public string NomeCompleto { get; set; }
        public DateTime DataNascimento { get; set; }
        public int Idade { get; set; }
        public DateTime DataMatricula { get; set; }
        public string Status { get; set; }
    }
}
