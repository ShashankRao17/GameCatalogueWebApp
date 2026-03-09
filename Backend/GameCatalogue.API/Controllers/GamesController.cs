using GameCatalogue.API.Data;
using GameCatalogue.API.DTOs;
using GameCatalogue.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GameCatalogue.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GamesController(GameCatalogueContext db) : ControllerBase
{
    // GET
    [HttpGet]
    public async Task<ActionResult<IEnumerable<GameDto>>> GetAll()
    {
        var games = await db.Games
            .OrderBy(g => g.Title)
            .Select(g => ToDto(g))
            .ToListAsync();

        return Ok(games);
    }

    // GET
    [HttpGet("{id}")]
    public async Task<ActionResult<GameDto>> GetById(int id)
    {
        var game = await db.Games.FindAsync(id);

        return game is null
            ? NotFound()
            : Ok(ToDto(game));
    }

    // POST
    [HttpPost]
    public async Task<ActionResult<GameDto>> Create(GameAddEditDto dto)
    {
        var game = FromDto(dto);

        db.Games.Add(game);
        await db.SaveChangesAsync();
        
        return CreatedAtAction(nameof(GetById), new { id = game.Id }, ToDto(game));
    }

    // PUT
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, GameAddEditDto dto)
    {
        var game = await db.Games.FindAsync(id);

        if (game is null)
            return NotFound();

        // Update the existing entity's properties
        game.Title = dto.Title;
        game.Genre = dto.Genre;
        game.Platform = dto.Platform;
        game.ReleaseYear = dto.ReleaseYear;

        await db.SaveChangesAsync();

        return NoContent();
    }

    // DELETE
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var game = await db.Games.FindAsync(id);

        if (game is null)
            return NotFound();

        db.Games.Remove(game);
        await db.SaveChangesAsync();

        return NoContent();
    }

    private static GameDto ToDto(Game g) =>
        new(g.Id, g.Title, g.Genre, g.Platform, g.ReleaseYear);

    private static Game FromDto(GameAddEditDto dto) => new()
    {
        Title = dto.Title,
        Genre = dto.Genre,
        Platform = dto.Platform,
        ReleaseYear = dto.ReleaseYear
    };
}
