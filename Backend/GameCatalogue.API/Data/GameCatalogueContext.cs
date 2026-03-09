using GameCatalogue.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GameCatalogue.API.Data;

/// <summary>
/// maps to database table.
/// </summary>
public class GameCatalogueContext(DbContextOptions<GameCatalogueContext> options) : DbContext(options)
{
    public DbSet<Game> Games => Set<Game>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Game>()
            .ToTable(t => t.HasCheckConstraint("CK_Game_ReleaseYear", "ReleaseYear >= 1970"));
        
        modelBuilder.Entity<Game>().HasData(
            new Game { Id = 1, Title = "The Legend of Zelda: Breath of the Wild", Genre = "Action-Adventure", Platform = "Nintendo Switch", ReleaseYear = 2017},
            new Game { Id = 2, Title = "God of War", Genre = "Action-Adventure", Platform = "PlayStation 4", ReleaseYear = 2018},
            new Game { Id = 3, Title = "Halo Infinite", Genre = "First-Person Shooter", Platform = "Xbox Series X", ReleaseYear = 2021},
            new Game { Id = 4, Title = "Elden Ring", Genre = "Action RPG", Platform = "PC", ReleaseYear = 2022}
        );
    }
}