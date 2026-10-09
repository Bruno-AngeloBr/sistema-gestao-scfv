using System;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace APIWeb_SCFV.Migrations
{
    /// <inheritdoc />
    public partial class CriarEstruturaInstituicao : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Atividades",
                columns: table => new
                {
                    AtividadeId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    Nome = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Atividades", x => x.AtividadeId);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Criancas",
                columns: table => new
                {
                    CriancaId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    NomeCompleto = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    DataNascimento = table.Column<DateTime>(type: "datetime(6)", nullable: false),
                    Idade = table.Column<int>(type: "int", nullable: false),
                    Sexo = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    RG = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    CPF = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Criancas", x => x.CriancaId);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Turmas",
                columns: table => new
                {
                    TurmaId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    Nome = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    IdadeMinima = table.Column<int>(type: "int", nullable: false),
                    IdadeMaxima = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Turmas", x => x.TurmaId);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Matriculas",
                columns: table => new
                {
                    MatriculaId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    CriancaId = table.Column<int>(type: "int", nullable: false),
                    DataMatricula = table.Column<DateTime>(type: "datetime(6)", nullable: false),
                    Status = table.Column<int>(type: "int", nullable: false),
                    TurmaId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Matriculas", x => x.MatriculaId);
                    table.ForeignKey(
                        name: "FK_Matriculas_Criancas_CriancaId",
                        column: x => x.CriancaId,
                        principalTable: "Criancas",
                        principalColumn: "CriancaId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Matriculas_Turmas_TurmaId",
                        column: x => x.TurmaId,
                        principalTable: "Turmas",
                        principalColumn: "TurmaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "TurmasAtividades",
                columns: table => new
                {
                    TurmaAtividadeId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    TurmaId = table.Column<int>(type: "int", nullable: false),
                    AtividadeId = table.Column<int>(type: "int", nullable: false),
                    DiaSemana = table.Column<int>(type: "int", nullable: false),
                    Periodo = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TurmasAtividades", x => x.TurmaAtividadeId);
                    table.ForeignKey(
                        name: "FK_TurmasAtividades_Atividades_AtividadeId",
                        column: x => x.AtividadeId,
                        principalTable: "Atividades",
                        principalColumn: "AtividadeId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TurmasAtividades_Turmas_TurmaId",
                        column: x => x.TurmaId,
                        principalTable: "Turmas",
                        principalColumn: "TurmaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "ChecklistsTecnicos",
                columns: table => new
                {
                    ChecklistTecnicoId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    ViolacaoDireitos = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Negligencia = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Violencia = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Abandono = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    BaixaFrequenciaEscolar = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    VulnerabilidadeSocioEconomica = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    ConflitosFamiliares = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    SobrecargaResponsavel = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DificuldadeSocializacao = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    ProblemasComportamento = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    PoucaParticipacaoFamiliar = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    EncaminhamentoSugerido = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    ObservacaoTecnica = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ChecklistsTecnicos", x => x.ChecklistTecnicoId);
                    table.ForeignKey(
                        name: "FK_ChecklistsTecnicos_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "ComposicoesFamiliares",
                columns: table => new
                {
                    ComposicaoFamiliarId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    DescricaoOrganizacaoFamilia = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    OutrasPessoasQueAuxiliam = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    MembrosEmSituacaoDeDificuldade = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ComposicoesFamiliares", x => x.ComposicaoFamiliarId);
                    table.ForeignKey(
                        name: "FK_ComposicoesFamiliares_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "CondicoesVidaRotina",
                columns: table => new
                {
                    CondicoesVidaRotinaId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    TipoMoradiaPropria = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    TipoMoradiaAlugada = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    TipoMoradiaCedida = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    NumeroDeComodos = table.Column<int>(type: "int", nullable: false),
                    DescricaoRotinaDiaria = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    ComQuemFicaForaDaEscola = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    DificuldadeFamiliaFinanceira = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DificuldadeFamiliaMoradia = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DificuldadeFamiliaAlimentacao = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DificuldadeFamiliaAcessoServicos = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DificuldadeFamiliaOutro = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    FamiliaPossuiRedeApoio = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    PossuiMatriculaEscola = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    AnoSerie = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Turno = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    FrequentaEscolaRegularmente = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    ApresentouFaltasFrequentes = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DescricaoMotivo = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    DescricaoDificuldadeAprendizagem = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    DescricaoProblemaComportamento = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    DescricaoEscolaJaAcionouPais = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    RelacaoColegasProfessores = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CondicoesVidaRotina", x => x.CondicoesVidaRotinaId);
                    table.ForeignKey(
                        name: "FK_CondicoesVidaRotina_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "DesenvolvimentosComportamentos",
                columns: table => new
                {
                    DesenvolvimentoComportamentoId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    DescricaoGeral = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    ExpressaSentimentoComFacilidade = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    TimidezExcessiva = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Agressividade = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Isolamento = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Agitacao = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Ansiedade = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    ApresentaOutros = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    PossuiMudancasRecentes = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    ComoReageRegras = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    RelacaoComResponsaveis = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    PossuiMomentosFamilia = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    PossuiConflitosFrequentes = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    FamiliaPossuiSituacaoRuimRecente = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    HouveViolenciaDomestica = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    HouveNegligencia = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    HouveTrabalhoInfantil = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    HouveUsoDeDrogasAlcool = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    HouveReclusosEgressosDaPrisao = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    HouveOutros = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    FamiliaFoiAcompanhada = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    CRAS = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    CREAS = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    ConselhoTutelar = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Saude = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    AcompanhadaOutros = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    InformacaoImportante = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DesenvolvimentosComportamentos", x => x.DesenvolvimentoComportamentoId);
                    table.ForeignKey(
                        name: "FK_DesenvolvimentosComportamentos_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Expectativas",
                columns: table => new
                {
                    ExpectativaId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    PorqueDaInscricao = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    ExpectativaDeDesenvolvimento = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    DisponibilidadeReunioesAtividades = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    PrefereWhatsapp = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    PrefereLigacao = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    PrefereRecado = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DificuldadeParaParticipar = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    PossuiOutraAtividade = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    ABDA = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Robotica = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    AtividadeOutros = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    DiasDaSemana = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Horario = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    AceitarTermoResponsabilidade = table.Column<bool>(type: "tinyint(1)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Expectativas", x => x.ExpectativaId);
                    table.ForeignKey(
                        name: "FK_Expectativas_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Identificacoes",
                columns: table => new
                {
                    IdentificacaoId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    Endereco = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Bairro = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    PossuiNecessidade = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DescricaoNecessidade = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    NomeDoResponsavel1 = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    GrauParentescoResponsavel1 = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    TelefoneDoResponsavel1 = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    RGResponsavel1 = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    CPFResponsavel1 = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    ProfissaoResponsavel1 = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    LocalDeTrabalhoResponsavel1 = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    RendaMensalResponsavel1 = table.Column<double>(type: "double", nullable: false),
                    NomeDoResponsavel2 = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    GrauParentescoResponsavel2 = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    TelefoneDoResponsavel2 = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    RGResponsavel2 = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    CPFResponsavel2 = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    ProfissaoResponsavel2 = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    LocalDeTrabalhoResponsavel2 = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    RendaMensalResponsavel2 = table.Column<double>(type: "double", nullable: true),
                    PrincipalResponsavelDiaADia = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    NumeroNIS = table.Column<int>(type: "int", nullable: false),
                    RecebeBeneficios = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    BolsaFamilia = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    BPC = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    AuxilioBrasil = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    Outros = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    ValorBeneficio = table.Column<double>(type: "double", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Identificacoes", x => x.IdentificacaoId);
                    table.ForeignKey(
                        name: "FK_Identificacoes_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Saudes",
                columns: table => new
                {
                    SaudeId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    PossuiAlergia = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DescricaoAlergia = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    UsaMedicacaoContinua = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DescricaoMedicacao = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    PossuiCondicaoSaude = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DescricaoCondicaoSaude = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    TeveInternacao = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DescricaoInternacao = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    AcompanhamentoPsicologo = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    AcompanhamentoPsiquiatra = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    AcompanhamentoNeurologista = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    OutroAcompanhamento = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    PossuiLaudoDiagnostico = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    TDAH = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    TEA = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DI = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    TOC = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    OutroDiagnostico = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    OrientacoesEspecificas = table.Column<string>(type: "longtext", nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Saudes", x => x.SaudeId);
                    table.ForeignKey(
                        name: "FK_Saudes_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "MatriculasAtividades",
                columns: table => new
                {
                    MatriculaAtividadeId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    TurmaAtividadeId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MatriculasAtividades", x => x.MatriculaAtividadeId);
                    table.ForeignKey(
                        name: "FK_MatriculasAtividades_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_MatriculasAtividades_TurmasAtividades_TurmaAtividadeId",
                        column: x => x.TurmaAtividadeId,
                        principalTable: "TurmasAtividades",
                        principalColumn: "TurmaAtividadeId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Familiares",
                columns: table => new
                {
                    FamiliarId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    ComposicaoFamiliarId = table.Column<int>(type: "int", nullable: false),
                    MatriculaId = table.Column<int>(type: "int", nullable: false),
                    Nome = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Vinculo = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Idade = table.Column<int>(type: "int", nullable: false),
                    Escolaridade = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Familiares", x => x.FamiliarId);
                    table.ForeignKey(
                        name: "FK_Familiares_ComposicoesFamiliares_ComposicaoFamiliarId",
                        column: x => x.ComposicaoFamiliarId,
                        principalTable: "ComposicoesFamiliares",
                        principalColumn: "ComposicaoFamiliarId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Familiares_Matriculas_MatriculaId",
                        column: x => x.MatriculaId,
                        principalTable: "Matriculas",
                        principalColumn: "MatriculaId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateIndex(
                name: "IX_ChecklistsTecnicos_MatriculaId",
                table: "ChecklistsTecnicos",
                column: "MatriculaId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_ComposicoesFamiliares_MatriculaId",
                table: "ComposicoesFamiliares",
                column: "MatriculaId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_CondicoesVidaRotina_MatriculaId",
                table: "CondicoesVidaRotina",
                column: "MatriculaId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_DesenvolvimentosComportamentos_MatriculaId",
                table: "DesenvolvimentosComportamentos",
                column: "MatriculaId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Expectativas_MatriculaId",
                table: "Expectativas",
                column: "MatriculaId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Familiares_ComposicaoFamiliarId",
                table: "Familiares",
                column: "ComposicaoFamiliarId");

            migrationBuilder.CreateIndex(
                name: "IX_Familiares_MatriculaId",
                table: "Familiares",
                column: "MatriculaId");

            migrationBuilder.CreateIndex(
                name: "IX_Identificacoes_MatriculaId",
                table: "Identificacoes",
                column: "MatriculaId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Matriculas_CriancaId",
                table: "Matriculas",
                column: "CriancaId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Matriculas_TurmaId",
                table: "Matriculas",
                column: "TurmaId");

            migrationBuilder.CreateIndex(
                name: "IX_MatriculasAtividades_MatriculaId_TurmaAtividadeId",
                table: "MatriculasAtividades",
                columns: new[] { "MatriculaId", "TurmaAtividadeId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_MatriculasAtividades_TurmaAtividadeId",
                table: "MatriculasAtividades",
                column: "TurmaAtividadeId");

            migrationBuilder.CreateIndex(
                name: "IX_Saudes_MatriculaId",
                table: "Saudes",
                column: "MatriculaId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_TurmasAtividades_AtividadeId",
                table: "TurmasAtividades",
                column: "AtividadeId");

            migrationBuilder.CreateIndex(
                name: "IX_TurmasAtividades_TurmaId_AtividadeId_DiaSemana_Periodo",
                table: "TurmasAtividades",
                columns: new[] { "TurmaId", "AtividadeId", "DiaSemana", "Periodo" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ChecklistsTecnicos");

            migrationBuilder.DropTable(
                name: "CondicoesVidaRotina");

            migrationBuilder.DropTable(
                name: "DesenvolvimentosComportamentos");

            migrationBuilder.DropTable(
                name: "Expectativas");

            migrationBuilder.DropTable(
                name: "Familiares");

            migrationBuilder.DropTable(
                name: "Identificacoes");

            migrationBuilder.DropTable(
                name: "MatriculasAtividades");

            migrationBuilder.DropTable(
                name: "Saudes");

            migrationBuilder.DropTable(
                name: "ComposicoesFamiliares");

            migrationBuilder.DropTable(
                name: "TurmasAtividades");

            migrationBuilder.DropTable(
                name: "Matriculas");

            migrationBuilder.DropTable(
                name: "Atividades");

            migrationBuilder.DropTable(
                name: "Criancas");

            migrationBuilder.DropTable(
                name: "Turmas");
        }
    }
}
