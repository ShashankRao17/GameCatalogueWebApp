using GameCatalogue.API.Controllers;
using GameCatalogue.API.Data;
using GameCatalogue.API.DTOs;
using GameCatalogue.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GameCatalogue.Tests;

/// <summary>
/// Unit tests for GamesController.
/// </summary>
public class GamesControllerTests
{
    // Creating a DbContext for each test
    private static GameCatalogueContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<GameCatalogueContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString()) // unique DB per test
            .Options;

        return new GameCatalogueContext(options);
    }

    // Sample Data for tests
    private static Game SampleGame() => new()
    {
        Title = "Test Game",
        Genre = "Action",
        Platform = "PC",
        ReleaseYear = 2024
    };

    [Fact]
    public async Task GetAll_ReturnsEmptyList_WhenNoGamesExist()
    {
        await using var db = CreateContext();
        var controller = new GamesController(db);

        var result = await controller.GetAll();

        var ok = Assert.IsType<OkObjectResult>(result.Result);
        var games = Assert.IsAssignableFrom<IEnumerable<GameDto>>(ok.Value);
        Assert.Empty(games);
    }

    [Fact]
    public async Task GetAll_ReturnsAllGames()
    {
        await using var db = CreateContext();
        db.Games.AddRange(SampleGame(), SampleGame());
        await db.SaveChangesAsync();

        var controller = new GamesController(db);
        var result = await controller.GetAll();

        var ok = Assert.IsType<OkObjectResult>(result.Result);
        var games = Assert.IsAssignableFrom<IEnumerable<GameDto>>(ok.Value);
        Assert.Equal(2, games.Count());
    }

    [Fact]
    public async Task GetById_ReturnsGame_WhenFound()
    {
        await using var db = CreateContext();
        var game = SampleGame();
        db.Games.Add(game);
        await db.SaveChangesAsync();

        var controller = new GamesController(db);
        var result = await controller.GetById(game.Id);

        var ok = Assert.IsType<OkObjectResult>(result.Result);
        var dto = Assert.IsType<GameDto>(ok.Value);
        Assert.Equal(game.Title, dto.Title);
    }

    [Fact]
    public async Task GetById_ReturnsNotFound_WhenMissing()
    {
        await using var db = CreateContext();
        var controller = new GamesController(db);

        var result = await controller.GetById(999);

        Assert.IsType<NotFoundResult>(result.Result);
    }

    [Fact]
    public async Task Create_AddsGame_AndReturns201()
    {
        await using var db = CreateContext();
        var controller = new GamesController(db);
        var dto = new GameAddEditDto("New Game", "RPG", "Switch", 2024);

        var result = await controller.Create(dto);

        var created = Assert.IsType<CreatedAtActionResult>(result.Result);
        var returned = Assert.IsType<GameDto>(created.Value);
        Assert.Equal("New Game", returned.Title);
        Assert.Equal(1, await db.Games.CountAsync());
    }

    [Fact]
    public async Task Update_ModifiesGame_AndReturns204()
    {
        await using var db = CreateContext();
        var game = SampleGame();
        db.Games.Add(game);
        await db.SaveChangesAsync();

        var controller = new GamesController(db);
        var updateDto = new GameAddEditDto("Updated Title", "Puzzle", "PC", 2024);

        var result = await controller.Update(game.Id, updateDto);

        Assert.IsType<NoContentResult>(result);
        var updated = await db.Games.FindAsync(game.Id);
        Assert.Equal("Updated Title", updated!.Title);
        Assert.Equal("Puzzle", updated.Genre);
    }

    [Fact]
    public async Task Update_ReturnsNotFound_WhenMissing()
    {
        await using var db = CreateContext();
        var controller = new GamesController(db);
        var dto = new GameAddEditDto("X", "X", "X", 2024);

        var result = await controller.Update(999, dto);

        Assert.IsType<NotFoundResult>(result);
    }

    [Fact]
    public async Task Delete_RemovesGame_AndReturns204()
    {
        await using var db = CreateContext();
        var game = SampleGame();
        db.Games.Add(game);
        await db.SaveChangesAsync();

        var controller = new GamesController(db);
        var result = await controller.Delete(game.Id);

        Assert.IsType<NoContentResult>(result);
        Assert.Equal(0, await db.Games.CountAsync());
    }

    [Fact]
    public async Task Delete_ReturnsNotFound_WhenMissing()
    {
        await using var db = CreateContext();
        var controller = new GamesController(db);

        var result = await controller.Delete(999);

        Assert.IsType<NotFoundResult>(result);
    }
}
