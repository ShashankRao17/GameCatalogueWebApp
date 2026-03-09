using System.ComponentModel.DataAnnotations;

namespace GameCatalogue.API.DTOs;

public record GameDto(
    int Id,
    string Title,
    string Genre,
    string Platform,
    int ReleaseYear
);

public record GameAddEditDto(
    [Required]
    [MaxLength(200, ErrorMessage = "Title cannot exceed 200 characters")]
    string Title,
    
    [Required]
    [MaxLength(100, ErrorMessage = "Genre cannot exceed 100 characters")]
    string Genre,
    
    [Required]
    [MaxLength(100, ErrorMessage = "Platform cannot exceed 100 characters")]
    string Platform,
    
    [Range(1970, int.MaxValue, ErrorMessage = "Release year must be 1970 or later.")]
    int ReleaseYear
);