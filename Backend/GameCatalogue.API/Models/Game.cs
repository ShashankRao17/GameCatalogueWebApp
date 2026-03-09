using System.ComponentModel.DataAnnotations;

namespace GameCatalogue.API.Models;

public class Game
{
    public int Id { get; set; }

    [MaxLength(200)]
    public required string Title { get; set; }

    [MaxLength(100)]
    public required string Genre { get; set; }

    [MaxLength(100)]
    public required string Platform { get; set; }

    public int ReleaseYear { get; set; }
}