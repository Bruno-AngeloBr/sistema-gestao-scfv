using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace APIWeb_SCFV.Migrations
{
    /// <inheritdoc />
    public partial class TornarCamposMatriculaOpcionais : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "PossuiOutraAtividade",
                table: "Expectativas",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "PorqueDaInscricao",
                table: "Expectativas",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "Horario",
                table: "Expectativas",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "ExpectativaDeDesenvolvimento",
                table: "Expectativas",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "DificuldadeParaParticipar",
                table: "Expectativas",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "DiasDaSemana",
                table: "Expectativas",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "RelacaoComResponsaveis",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "PossuiMudancasRecentes",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "PossuiMomentosFamilia",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "PossuiConflitosFrequentes",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "InformacaoImportante",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoGeral",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "ComoReageRegras",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "RelacaoColegasProfessores",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<int>(
                name: "NumeroDeComodos",
                table: "CondicoesVidaRotina",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AlterColumn<string>(
                name: "FamiliaPossuiRedeApoio",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoRotinaDiaria",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoProblemaComportamento",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoEscolaJaAcionouPais",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoDificuldadeAprendizagem",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "ComQuemFicaForaDaEscola",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "OutrasPessoasQueAuxiliam",
                table: "ComposicoesFamiliares",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "MembrosEmSituacaoDeDificuldade",
                table: "ComposicoesFamiliares",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoOrganizacaoFamilia",
                table: "ComposicoesFamiliares",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "ObservacaoTecnica",
                table: "ChecklistsTecnicos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "EncaminhamentoSugerido",
                table: "ChecklistsTecnicos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<string>(
                name: "ClassificacaoTecnica",
                table: "ChecklistsTecnicos",
                type: "longtext",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "longtext")
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Expectativas",
                keyColumn: "PossuiOutraAtividade",
                keyValue: null,
                column: "PossuiOutraAtividade",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "PossuiOutraAtividade",
                table: "Expectativas",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "Expectativas",
                keyColumn: "PorqueDaInscricao",
                keyValue: null,
                column: "PorqueDaInscricao",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "PorqueDaInscricao",
                table: "Expectativas",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "Expectativas",
                keyColumn: "Horario",
                keyValue: null,
                column: "Horario",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "Horario",
                table: "Expectativas",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "Expectativas",
                keyColumn: "ExpectativaDeDesenvolvimento",
                keyValue: null,
                column: "ExpectativaDeDesenvolvimento",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "ExpectativaDeDesenvolvimento",
                table: "Expectativas",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "Expectativas",
                keyColumn: "DificuldadeParaParticipar",
                keyValue: null,
                column: "DificuldadeParaParticipar",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "DificuldadeParaParticipar",
                table: "Expectativas",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "Expectativas",
                keyColumn: "DiasDaSemana",
                keyValue: null,
                column: "DiasDaSemana",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "DiasDaSemana",
                table: "Expectativas",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "DesenvolvimentosComportamentos",
                keyColumn: "RelacaoComResponsaveis",
                keyValue: null,
                column: "RelacaoComResponsaveis",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "RelacaoComResponsaveis",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "DesenvolvimentosComportamentos",
                keyColumn: "PossuiMudancasRecentes",
                keyValue: null,
                column: "PossuiMudancasRecentes",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "PossuiMudancasRecentes",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "DesenvolvimentosComportamentos",
                keyColumn: "PossuiMomentosFamilia",
                keyValue: null,
                column: "PossuiMomentosFamilia",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "PossuiMomentosFamilia",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "DesenvolvimentosComportamentos",
                keyColumn: "PossuiConflitosFrequentes",
                keyValue: null,
                column: "PossuiConflitosFrequentes",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "PossuiConflitosFrequentes",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "DesenvolvimentosComportamentos",
                keyColumn: "InformacaoImportante",
                keyValue: null,
                column: "InformacaoImportante",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "InformacaoImportante",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "DesenvolvimentosComportamentos",
                keyColumn: "DescricaoGeral",
                keyValue: null,
                column: "DescricaoGeral",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoGeral",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "DesenvolvimentosComportamentos",
                keyColumn: "ComoReageRegras",
                keyValue: null,
                column: "ComoReageRegras",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "ComoReageRegras",
                table: "DesenvolvimentosComportamentos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "CondicoesVidaRotina",
                keyColumn: "RelacaoColegasProfessores",
                keyValue: null,
                column: "RelacaoColegasProfessores",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "RelacaoColegasProfessores",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AlterColumn<int>(
                name: "NumeroDeComodos",
                table: "CondicoesVidaRotina",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.UpdateData(
                table: "CondicoesVidaRotina",
                keyColumn: "FamiliaPossuiRedeApoio",
                keyValue: null,
                column: "FamiliaPossuiRedeApoio",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "FamiliaPossuiRedeApoio",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "CondicoesVidaRotina",
                keyColumn: "DescricaoRotinaDiaria",
                keyValue: null,
                column: "DescricaoRotinaDiaria",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoRotinaDiaria",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "CondicoesVidaRotina",
                keyColumn: "DescricaoProblemaComportamento",
                keyValue: null,
                column: "DescricaoProblemaComportamento",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoProblemaComportamento",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "CondicoesVidaRotina",
                keyColumn: "DescricaoEscolaJaAcionouPais",
                keyValue: null,
                column: "DescricaoEscolaJaAcionouPais",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoEscolaJaAcionouPais",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "CondicoesVidaRotina",
                keyColumn: "DescricaoDificuldadeAprendizagem",
                keyValue: null,
                column: "DescricaoDificuldadeAprendizagem",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoDificuldadeAprendizagem",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "CondicoesVidaRotina",
                keyColumn: "ComQuemFicaForaDaEscola",
                keyValue: null,
                column: "ComQuemFicaForaDaEscola",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "ComQuemFicaForaDaEscola",
                table: "CondicoesVidaRotina",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "ComposicoesFamiliares",
                keyColumn: "OutrasPessoasQueAuxiliam",
                keyValue: null,
                column: "OutrasPessoasQueAuxiliam",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "OutrasPessoasQueAuxiliam",
                table: "ComposicoesFamiliares",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "ComposicoesFamiliares",
                keyColumn: "MembrosEmSituacaoDeDificuldade",
                keyValue: null,
                column: "MembrosEmSituacaoDeDificuldade",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "MembrosEmSituacaoDeDificuldade",
                table: "ComposicoesFamiliares",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "ComposicoesFamiliares",
                keyColumn: "DescricaoOrganizacaoFamilia",
                keyValue: null,
                column: "DescricaoOrganizacaoFamilia",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "DescricaoOrganizacaoFamilia",
                table: "ComposicoesFamiliares",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "ChecklistsTecnicos",
                keyColumn: "ObservacaoTecnica",
                keyValue: null,
                column: "ObservacaoTecnica",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "ObservacaoTecnica",
                table: "ChecklistsTecnicos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "ChecklistsTecnicos",
                keyColumn: "EncaminhamentoSugerido",
                keyValue: null,
                column: "EncaminhamentoSugerido",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "EncaminhamentoSugerido",
                table: "ChecklistsTecnicos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "ChecklistsTecnicos",
                keyColumn: "ClassificacaoTecnica",
                keyValue: null,
                column: "ClassificacaoTecnica",
                value: "");

            migrationBuilder.AlterColumn<string>(
                name: "ClassificacaoTecnica",
                table: "ChecklistsTecnicos",
                type: "longtext",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "longtext",
                oldNullable: true)
                .Annotation("MySql:CharSet", "utf8mb4")
                .OldAnnotation("MySql:CharSet", "utf8mb4");
        }
    }
}
