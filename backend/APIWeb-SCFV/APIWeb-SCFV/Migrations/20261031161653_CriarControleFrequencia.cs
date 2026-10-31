using System;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace APIWeb_SCFV.Migrations
{
    /// <inheritdoc />
    public partial class CriarControleFrequencia : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Matriculas_Turmas_TurmaId",
                table: "Matriculas");

            migrationBuilder.DropForeignKey(
                name: "FK_TurmasAtividades_Atividades_AtividadeId",
                table: "TurmasAtividades");

            migrationBuilder.DropForeignKey(
                name: "FK_TurmasAtividades_Turmas_TurmaId",
                table: "TurmasAtividades");

            migrationBuilder.AddColumn<int>(
                name: "EducadorId",
                table: "Turmas",
                type: "int",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Chamadas",
                columns: table => new
                {
                    ChamadaId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    TurmaAtividadeId = table.Column<int>(type: "int", nullable: false),
                    Data = table.Column<DateTime>(type: "date", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Chamadas", x => x.ChamadaId);
                    table.ForeignKey(
                        name: "FK_Chamadas_TurmasAtividades_TurmaAtividadeId",
                        column: x => x.TurmaAtividadeId,
                        principalTable: "TurmasAtividades",
                        principalColumn: "TurmaAtividadeId",
                        onDelete: ReferentialAction.Restrict);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Frequencias",
                columns: table => new
                {
                    FrequenciaId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    ChamadaId = table.Column<int>(type: "int", nullable: false),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    Presente = table.Column<bool>(type: "tinyint(1)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Frequencias", x => x.FrequenciaId);
                    table.ForeignKey(
                        name: "FK_Frequencias_Chamadas_ChamadaId",
                        column: x => x.ChamadaId,
                        principalTable: "Chamadas",
                        principalColumn: "ChamadaId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Frequencias_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Restrict);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateIndex(
                name: "IX_Turmas_EducadorId",
                table: "Turmas",
                column: "EducadorId");

            migrationBuilder.CreateIndex(
                name: "IX_Chamadas_TurmaAtividadeId_Data",
                table: "Chamadas",
                columns: new[] { "TurmaAtividadeId", "Data" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Frequencias_ChamadaId_MatriculaId",
                table: "Frequencias",
                columns: new[] { "ChamadaId", "MatriculaId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Frequencias_MatriculaId",
                table: "Frequencias",
                column: "MatriculaId");

            migrationBuilder.AddForeignKey(
                name: "FK_Matriculas_Turmas_TurmaId",
                table: "Matriculas",
                column: "TurmaId",
                principalTable: "Turmas",
                principalColumn: "TurmaId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Turmas_Usuarios_EducadorId",
                table: "Turmas",
                column: "EducadorId",
                principalTable: "Usuarios",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_TurmasAtividades_Atividades_AtividadeId",
                table: "TurmasAtividades",
                column: "AtividadeId",
                principalTable: "Atividades",
                principalColumn: "AtividadeId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_TurmasAtividades_Turmas_TurmaId",
                table: "TurmasAtividades",
                column: "TurmaId",
                principalTable: "Turmas",
                principalColumn: "TurmaId",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Matriculas_Turmas_TurmaId",
                table: "Matriculas");

            migrationBuilder.DropForeignKey(
                name: "FK_Turmas_Usuarios_EducadorId",
                table: "Turmas");

            migrationBuilder.DropForeignKey(
                name: "FK_TurmasAtividades_Atividades_AtividadeId",
                table: "TurmasAtividades");

            migrationBuilder.DropForeignKey(
                name: "FK_TurmasAtividades_Turmas_TurmaId",
                table: "TurmasAtividades");

            migrationBuilder.DropTable(
                name: "Frequencias");

            migrationBuilder.DropTable(
                name: "Chamadas");

            migrationBuilder.DropIndex(
                name: "IX_Turmas_EducadorId",
                table: "Turmas");

            migrationBuilder.DropColumn(
                name: "EducadorId",
                table: "Turmas");

            migrationBuilder.AddForeignKey(
                name: "FK_Matriculas_Turmas_TurmaId",
                table: "Matriculas",
                column: "TurmaId",
                principalTable: "Turmas",
                principalColumn: "TurmaId");

            migrationBuilder.AddForeignKey(
                name: "FK_TurmasAtividades_Atividades_AtividadeId",
                table: "TurmasAtividades",
                column: "AtividadeId",
                principalTable: "Atividades",
                principalColumn: "AtividadeId",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TurmasAtividades_Turmas_TurmaId",
                table: "TurmasAtividades",
                column: "TurmaId",
                principalTable: "Turmas",
                principalColumn: "TurmaId",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
