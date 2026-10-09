using APIWeb_SCFV.Models;
using Microsoft.EntityFrameworkCore;
using APIWeb_SCFV.Models.Matriculas;

namespace APIWeb_SCFV.Context
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {

        }

        //Tabela usuários
        public DbSet<Usuario> Usuarios { get; set; }

        //Matrículas
        public DbSet<Crianca> Criancas { get; set; }
        public DbSet<Matricula> Matriculas { get; set; }

        //Informações da criança
        public DbSet<Identificacao> Identificacoes { get; set; }
        public DbSet<Saude> Saudes { get; set; }
        public DbSet<ComposicaoFamiliar> ComposicoesFamiliares { get; set; }
        public DbSet<Familiar> Familiares { get; set; }
        public DbSet<CondicoesVidaRotina> CondicoesVidaRotina { get; set; }
        public DbSet<DesenvolvimentoComportamento> DesenvolvimentosComportamentos { get; set; }
        public DbSet<Expectativa> Expectativas { get; set; }
        public DbSet<ChecklistTecnico> ChecklistsTecnicos { get; set; }

        // Turmas e atividades
        public DbSet<Turma> Turmas { get; set; }
        public DbSet<Atividade> Atividades { get; set; }
        public DbSet<TurmaAtividade> TurmasAtividades { get; set; }
        public DbSet<MatriculaAtividade> MatriculasAtividades { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Uma criança possui, no máximo, uma matrícula
            modelBuilder.Entity<Crianca>()
                .HasOne(c => c.Matricula)
                .WithOne(m => m.Crianca)
                .HasForeignKey<Matricula>(m => m.CriancaId);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.Identificacao)
                .WithOne(i => i.Matricula)
                .HasForeignKey<Identificacao>(i => i.MatriculaId);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.Saude)
                .WithOne(s => s.Matricula)
                .HasForeignKey<Saude>(s => s.MatriculaId);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.ComposicaoFamiliar)
                .WithOne(c => c.Matricula)
                .HasForeignKey<ComposicaoFamiliar>(c => c.MatriculaId);

            modelBuilder.Entity<ComposicaoFamiliar>()
                .HasMany(c => c.Familiares)
                .WithOne(f => f.ComposicaoFamiliar)
                .HasForeignKey(f => f.ComposicaoFamiliarId);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.CondicoesVidaRotina)
                .WithOne(r => r.Matricula)
                .HasForeignKey<CondicoesVidaRotina>(r => r.MatriculaId);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.DesenvolvimentoComportamento)
                .WithOne(d => d.Matricula)
                .HasForeignKey<DesenvolvimentoComportamento>(
                    d => d.MatriculaId);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.Expectativa)
                .WithOne(e => e.Matricula)
                .HasForeignKey<Expectativa>(e => e.MatriculaId);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.ChecklistTecnico)
                .WithOne(c => c.Matricula)
                .HasForeignKey<ChecklistTecnico>(c => c.MatriculaId);

            modelBuilder.Entity<MatriculaAtividade>()
                .HasIndex(ma => new { ma.MatriculaId, ma.TurmaAtividadeId })
                .IsUnique();

            modelBuilder.Entity<TurmaAtividade>()
                .HasIndex(ta => new
                {
                    ta.TurmaId,
                    ta.AtividadeId,
                    ta.DiaSemana,
                    ta.Periodo
                })
                .IsUnique();
        }
    }
}
