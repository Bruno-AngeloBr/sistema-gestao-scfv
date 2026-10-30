using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace APIWeb_SCFV.Migrations
{
    /// <inheritdoc />
    public partial class AdicionarCompromissosExpectativa : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "AceitarTermoResponsabilidade",
                table: "Expectativas",
                newName: "RespeitarNormasServico");

            migrationBuilder.AddColumn<bool>(
                name: "InformarAusenciasDesistencia",
                table: "Expectativas",
                type: "tinyint(1)",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<bool>(
                name: "ManterDadosAtualizados",
                table: "Expectativas",
                type: "tinyint(1)",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<bool>(
                name: "ParticiparAtividadesPropostas",
                table: "Expectativas",
                type: "tinyint(1)",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "InformarAusenciasDesistencia",
                table: "Expectativas");

            migrationBuilder.DropColumn(
                name: "ManterDadosAtualizados",
                table: "Expectativas");

            migrationBuilder.DropColumn(
                name: "ParticiparAtividadesPropostas",
                table: "Expectativas");

            migrationBuilder.RenameColumn(
                name: "RespeitarNormasServico",
                table: "Expectativas",
                newName: "AceitarTermoResponsabilidade");
        }
    }
}
