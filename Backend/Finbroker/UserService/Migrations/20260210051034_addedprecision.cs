using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace UserService.Migrations
{
    /// <inheritdoc />
    public partial class addedprecision : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "ImageUrl",
                table: "KycDocuments",
                newName: "DocumentType");

            migrationBuilder.AddColumn<string>(
                name: "DocumentNumber",
                table: "KycDocuments",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "DocumentNumber",
                table: "KycDocuments");

            migrationBuilder.RenameColumn(
                name: "DocumentType",
                table: "KycDocuments",
                newName: "ImageUrl");
        }
    }
}
