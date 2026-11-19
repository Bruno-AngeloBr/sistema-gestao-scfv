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

        // Frequência e chamada
        public DbSet<Chamada> Chamadas { get; set; }
        public DbSet<Frequencia> Frequencias { get; set; }

        // Evolução
        public DbSet<Evolucao> Evolucoes { get; set; }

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

            // Educador responsável pela turma
            modelBuilder.Entity<Turma>()
                .HasOne(t => t.Educador)
                .WithMany()
                .HasForeignKey(t => t.EducadorId)
                .OnDelete(DeleteBehavior.Restrict);

            // Matrícula pertence a uma turma (opcional)
            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.Turma)
                .WithMany(t => t.Matriculas)
                .HasForeignKey(m => m.TurmaId)
                .OnDelete(DeleteBehavior.Restrict);

            // TurmaAtividade pertence a uma turma
            modelBuilder.Entity<TurmaAtividade>()
                .HasOne(ta => ta.Turma)
                .WithMany(t => t.TurmasAtividades)
                .HasForeignKey(ta => ta.TurmaId)
                .OnDelete(DeleteBehavior.Restrict);

            // TurmaAtividade pertence a uma atividade
            modelBuilder.Entity<TurmaAtividade>()
                .HasOne(ta => ta.Atividade)
                .WithMany(a => a.TurmasAtividades)
                .HasForeignKey(ta => ta.AtividadeId)
                .OnDelete(DeleteBehavior.Restrict);

            // Chamada pertence a uma TurmaAtividade
            modelBuilder.Entity<Chamada>()
                .HasOne(c => c.TurmaAtividade)
                .WithMany(ta => ta.Chamadas)
                .HasForeignKey(c => c.TurmaAtividadeId)
                .OnDelete(DeleteBehavior.Restrict);

            // Frequência pertence a uma chamada
            modelBuilder.Entity<Frequencia>()
                .HasOne(f => f.Chamada)
                .WithMany(c => c.Frequencias)
                .HasForeignKey(f => f.ChamadaId)
                .OnDelete(DeleteBehavior.Cascade);

            // Frequência pertence a uma matrícula
            modelBuilder.Entity<Frequencia>()
                .HasOne(f => f.Matricula)
                .WithMany()
                .HasForeignKey(f => f.MatriculaId)
                .OnDelete(DeleteBehavior.Restrict);

            // Uma matrícula só pode aparecer uma vez em cada chamada
            modelBuilder.Entity<Frequencia>()
                .HasIndex(f => new { f.ChamadaId, f.MatriculaId })
                .IsUnique();

            // Uma atividade só pode ter uma chamada por data
            modelBuilder.Entity<Chamada>()
                .Property(c => c.Data)
                .HasColumnType("date");

            modelBuilder.Entity<Chamada>()
                .HasIndex(c => new { c.TurmaAtividadeId, c.Data })
                .IsUnique();

            // Iniciar MatriculasAtividade = 1 -> Ativa
            modelBuilder.Entity<MatriculaAtividade>()
                .Property(ma => ma.Ativa)
                .HasDefaultValue(true);

            // Evolução pertence a uma criança
            modelBuilder.Entity<Evolucao>()
                .HasOne(e => e.Crianca)
                .WithMany()
                .HasForeignKey(e => e.CriancaId)
                .OnDelete(DeleteBehavior.Restrict);

            // Evolução pertence a um usuário
            modelBuilder.Entity<Evolucao>()
                .HasOne(e => e.Usuario)
                .WithMany()
                .HasForeignKey(e => e.UsuarioId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
