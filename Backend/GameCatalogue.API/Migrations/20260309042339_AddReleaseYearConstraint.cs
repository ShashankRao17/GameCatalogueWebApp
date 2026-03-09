using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GameCatalogue.API.Migrations
{
    /// <inheritdoc />
    public partial class AddReleaseYearConstraint : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddCheckConstraint(
                name: "CK_Game_ReleaseYear",
                table: "Games",
                sql: "ReleaseYear >= 1970");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropCheckConstraint(
                name: "CK_Game_ReleaseYear",
                table: "Games");
        }
    }
}
