using AdminService.Data;
using AdminService.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using System.Text;

namespace AdminService
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // =========================
            // CONTROLLERS & SWAGGER
            // =========================
            builder.Services.AddControllers();
            builder.Services.AddOpenApi();

            // =========================
            // DB CONTEXT (DI)
            // =========================
            builder.Services.AddDbContext<AdminDbContext>(options =>
            {
                options.UseSqlServer(
                    builder.Configuration.GetConnectionString("AdminDb")
                );
            });

            // =========================
            // JWT SERVICE (TOKEN GENERATION)
            // =========================
            builder.Services.AddScoped<JwtService>();

            // =========================
            // JWT AUTHENTICATION (TOKEN VALIDATION)
            // =========================
            builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    options.SaveToken = true;

                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuer = true,
                        ValidateAudience = true,
                        ValidateLifetime = true,
                        ValidateIssuerSigningKey = true,

                        ValidIssuer = builder.Configuration["Jwt:Issuer"],
                        ValidAudience = builder.Configuration["Jwt:Audience"],

                        IssuerSigningKey = new SymmetricSecurityKey(
                            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"])
                        ),

                        NameClaimType = ClaimTypes.NameIdentifier,
                        RoleClaimType = ClaimTypes.Role,
                        ClockSkew = TimeSpan.Zero
                    };
                });

            var app = builder.Build();

            // =========================
            // MIDDLEWARE PIPELINE
            // =========================
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.UseAuthentication();
            app.UseAuthorization();

            app.MapControllers();
            app.Run();
        }
    }
}
