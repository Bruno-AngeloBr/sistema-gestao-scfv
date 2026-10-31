using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace APIWeb_SCFV.Migrations
{
    /// <inheritdoc />
    public partial class AddSeparacoesConflituosas : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "HouveSeparacoesConflituosas",
                table: "DesenvolvimentosComportamentos",
                type: "tinyint(1)",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "HouveSeparacoesConflituosas",
                table: "DesenvolvimentosComportamentos");
        }
    }
}
