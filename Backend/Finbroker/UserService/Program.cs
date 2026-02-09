using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using System.Security.Claims;
using UserService.Data;
using UserService.Repositories;
using UserService.Repositories.Interfaces;
using UserService.Services;

namespace UserService
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // =========================
            // ADD SERVICES
            // =========================

            builder.Services.AddControllers();

            // OpenAPI / Swagger
            builder.Services.AddOpenApi();

            // =========================
            // DATABASE CONTEXT
            // =========================
            builder.Services.AddDbContext<UserDbContext>(options =>
            {
                options.UseSqlServer(
                    builder.Configuration.GetConnectionString("UserDb")
                );
            });

            // =========================
            // REPOSITORY DI
            // =========================
            builder.Services.AddScoped<IUserRepository, UserRepository>();
            builder.Services.AddScoped<IFinancialProfileRepository, FinancialProfileRepository>();
            builder.Services.AddScoped<IKycRepository, KycRepository>();

            // =========================
            // JWT TOKEN SERVICE
            // =========================
            builder.Services.AddScoped<JwtTokenService>();

            // =========================
            // JWT AUTHENTICATION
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

                        // 👇 IMPORTANT: aligns with your updated JWT claims
                        NameClaimType = ClaimTypes.NameIdentifier,
                        RoleClaimType = ClaimTypes.Role,

                        // 👇 Recommended: no tolerance for expired tokens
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
