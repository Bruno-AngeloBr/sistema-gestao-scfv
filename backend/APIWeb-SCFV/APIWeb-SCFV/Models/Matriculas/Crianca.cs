namespace APIWeb_SCFV.Models.Matriculas
{
    public class Crianca
    {
        public int CriancaId { get; set; }
        public string NomeCompleto { get; set; }
        public DateTime DataNascimento { get; set; }
        public int Idade { get; set; }
        public string? Sexo { get; set; }
        public string? RG { get; set; }
        public string? CPF { get; set; }

        public Matricula Matricula { get; set; } = null!;
    }
}
