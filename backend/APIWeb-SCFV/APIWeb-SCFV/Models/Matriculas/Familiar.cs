namespace APIWeb_SCFV.Models.Matriculas
{
    public class Familiar
    {
        public int FamiliarId { get; set; }

        public int MatriculaId { get; set; }
        public Matricula Matricula { get; set; }

        public string Nome { get; set; }
        public string Vinculo { get; set; }
        public int Idade { get; set; }
        public string Escolaridade { get; set; }
    }
}
