using Microsoft.AspNetCore.Http;
using APIWeb_SCFV.Models.DTOs.Chamadas;
using APIWeb_SCFV.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using APIWeb_SCFV.Context;
using Microsoft.AspNetCore.Authorization;

namespace APIWeb_SCFV.Controllers
{
    [Authorize(Roles = "1,2,3,4,5")]
    [Route("api/[controller]")]
    [ApiController]
    public class ChamadasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChamadasController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> CriarChamada([FromBody] CriarChamadaDTO dto)
        {
            // Validar data
            if (dto.Data == default)
                return BadRequest("Informe uma data válida.");

            // Verificar se a atividade da turma existe
            var turmaAtividade = await _context.TurmasAtividades
                .FirstOrDefaultAsync(ta =>
                    ta.TurmaAtividadeId == dto.TurmaAtividadeId);

            if (turmaAtividade == null)
                return NotFound("Atividade da turma não encontrada.");

            // Verificar se já existe chamada para essa atividade nessa data
            var data = dto.Data.Date;

            var chamadaExiste = await _context.Chamadas
                .AnyAsync(c =>
                    c.TurmaAtividadeId == dto.TurmaAtividadeId &&
                    c.Data == data);

            if (chamadaExiste)
                return Conflict("Já existe uma chamada para essa atividade nesta data.");

            // Buscar alunos inscritos na atividade
            var matriculas = await _context.MatriculasAtividades
                .Where(ma =>
                    ma.TurmaAtividadeId == dto.TurmaAtividadeId &&
                    ma.Ativa)
                .Select(ma => ma.MatriculaId)
                .ToListAsync();

            if (!matriculas.Any())
                return BadRequest("Não existem alunos inscritos nesta atividade.");

            // 5. Criar chamada
            var chamada = new Chamada
            {
                TurmaAtividadeId = dto.TurmaAtividadeId,
                Data = data,

                Frequencias = matriculas.Select(matriculaId =>
                    new Frequencia
                    {
                        MatriculaId = matriculaId,
                        Presente = true
                    }).ToList()
            };

            // 6. Salvar
            _context.Chamadas.Add(chamada);

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException)
            {
                // Protege também contra duas requisições simultâneas
                return Conflict("Já existe uma chamada para essa atividade nesta data.");
            }

            return CreatedAtAction(nameof(CriarChamada),new { id = chamada.ChamadaId },new
            {
                mensagem = "Chamada criada com sucesso.",
                chamadaId = chamada.ChamadaId,
                turmaAtividadeId = chamada.TurmaAtividadeId,
                data = chamada.Data,
                quantidadeAlunos = chamada.Frequencias.Count
            });
        }

        [HttpGet("{chamadaId}")]
        public async Task<IActionResult> BuscarChamada(int chamadaId)
        {
            // Buscar os dados da chamada e suas frequências
            var chamada = await _context.Chamadas
                .Where(c => c.ChamadaId == chamadaId)
                .Select(c => new ChamadaRespostaDTO
                {
                    ChamadaId = c.ChamadaId,
                    TurmaAtividadeId = c.TurmaAtividadeId,
                    NomeTurma = c.TurmaAtividade.Turma.Nome,
                    NomeAtividade = c.TurmaAtividade.Atividade.Nome,
                    DiaSemana = c.TurmaAtividade.DiaSemana.ToString(),
                    Periodo = c.TurmaAtividade.Periodo.ToString(),
                    Data = c.Data,

                    Frequencias = c.Frequencias
                        .Select(f => new FrequenciaRespostaDTO
                        {
                            FrequenciaId = f.FrequenciaId,
                            MatriculaId = f.MatriculaId,
                            CriancaId = f.Matricula.CriancaId,
                            NomeCompleto = f.Matricula.Crianca.NomeCompleto,
                            Presente = f.Presente
                        })
                        .ToList()
                })
                .FirstOrDefaultAsync();

            if (chamada == null)
                return NotFound("Chamada não encontrada.");

            // Buscar as matrículas que possuem inscrição ativa nessa atividade
            var matriculasAtivas = await _context.MatriculasAtividades
                .Where(ma =>
                    ma.TurmaAtividadeId == chamada.TurmaAtividadeId &&
                    ma.Ativa)
                .Select(ma => ma.MatriculaId)
                .ToListAsync();

            // Complementar o DTO em memória
            foreach (var frequencia in chamada.Frequencias)
            {
                frequencia.InscricaoAtiva = matriculasAtivas
                    .Contains(frequencia.MatriculaId);
            }

            return Ok(chamada);
        }

        [HttpPut("{chamadaId}/frequencias")]
        public async Task<IActionResult> AtualizarFrequencias(
            int chamadaId,
            [FromBody] AtualizarFrequenciasDTO dto)
        {
            // Verificar se a chamada existe
            var chamada = await _context.Chamadas
                .FirstOrDefaultAsync(c => c.ChamadaId == chamadaId);

            if (chamada == null)
                return NotFound("Chamada não encontrada.");

            // Verificar se a lista não está vazia
            if (dto.Frequencias == null || !dto.Frequencias.Any())
                return BadRequest("Informe as frequências que deseja atualizar.");

            // Verificar IDs duplicados
            var ids = dto.Frequencias.Select(f => f.FrequenciaId).ToList();

            if (ids.Distinct().Count() != ids.Count)
                return BadRequest("A lista contém frequências duplicadas.");

            // Buscar somente frequências pertencentes à chamada
            var frequencias = await _context.Frequencias
                .Where(f =>
                    f.ChamadaId == chamadaId &&
                    ids.Contains(f.FrequenciaId))
                .ToListAsync();

            // Validar se todos os registros pertencem à chamada
            if (frequencias.Count != ids.Count)
                return BadRequest("Uma ou mais frequências não pertencem a esta chamada.");

            // Buscar matrículas atualmente inscritas na atividade
            var matriculasAtivas = await _context.MatriculasAtividades
                .Where(ma =>
                    ma.TurmaAtividadeId == chamada.TurmaAtividadeId &&
                    ma.Ativa)
                .Select(ma => ma.MatriculaId)
                .ToListAsync();

            // Verificar se alguma frequência pertence a aluno com inscrição inativa
            var possuiInativos = frequencias.Any(f =>
                !matriculasAtivas.Contains(f.MatriculaId));

            if (possuiInativos)
                return BadRequest(
                    "Não é possível alterar frequências de alunos com inscrição inativa na atividade."
                );

            // Atualizar as presenças
            foreach (var frequencia in frequencias)
            {
                var atualizacao = dto.Frequencias
                    .First(f => f.FrequenciaId == frequencia.FrequenciaId);

                frequencia.Presente = atualizacao.Presente;
            }

            // Salvar alterações
            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensagem = "Frequências atualizadas com sucesso.",
                chamadaId = chamadaId,
                quantidadeAtualizada = frequencias.Count
            });
        }


        [HttpGet("buscar")]
        public async Task<IActionResult> BuscarChamadaPorAtividadeData(
            [FromQuery] int turmaAtividadeId,
            [FromQuery] DateTime data)
        {
            var dataBusca = data.Date;

            var chamadaId = await _context.Chamadas
                .Where(c =>
                    c.TurmaAtividadeId == turmaAtividadeId &&
                    c.Data == dataBusca)
                .Select(c => (int?)c.ChamadaId)
                .FirstOrDefaultAsync();

            if (chamadaId == null)
                return NotFound("Chamada não encontrada.");

            return Ok(new
            {
                chamadaId = chamadaId
            });
        }

        [HttpGet("atividade/{turmaAtividadeId}/datas")]
        public async Task<IActionResult> BuscarDatasChamadas(int turmaAtividadeId)
        {
            // Verificar se a atividade da turma existe
            var atividadeExiste = await _context.TurmasAtividades
                .AnyAsync(ta => ta.TurmaAtividadeId == turmaAtividadeId);

            if (!atividadeExiste)
                return NotFound("Atividade da turma não encontrada.");

            // Buscar as datas que possuem chamadas registradas
            var datas = await _context.Chamadas
                .Where(c => c.TurmaAtividadeId == turmaAtividadeId)
                .OrderBy(c => c.Data)
                .Select(c => c.Data)
                .ToListAsync();

            return Ok(datas);
        }

        [HttpGet("frequencia/{matriculaId}")]
        public async Task<IActionResult> BuscarFrequenciaGeral(int matriculaId)
        {
            // Verificar se a matrícula existe
            var matricula = await _context.Matriculas
                .Where(m => m.MatriculaId == matriculaId)
                .Select(m => new
                {
                    m.MatriculaId,
                    NomeCompleto = m.Crianca.NomeCompleto
                })
                .FirstOrDefaultAsync();

            if (matricula == null)
                return NotFound("Matrícula não encontrada.");

            // Buscar todas as frequências registradas para essa matrícula
            var frequencias = _context.Frequencias
                .Where(f => f.MatriculaId == matriculaId);

            var totalAulas = await frequencias.CountAsync();

            var presencas = await frequencias
                .CountAsync(f => f.Presente);

            var ausencias = totalAulas - presencas;

            var percentual = totalAulas == 0
                ? 0
                : Math.Round((double)presencas / totalAulas * 100, 2);

            return Ok(new
            {
                matriculaId = matricula.MatriculaId,
                nomeCompleto = matricula.NomeCompleto,
                totalAulas,
                presencas,
                ausencias,
                percentualFrequencia = percentual
            });
        }
    }
}
