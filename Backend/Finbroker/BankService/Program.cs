using BankService.Data;
using BankService.Repositories;
using BankService.Repositories.Interfaces;
using BankService.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using System.Text;

namespace BankService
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
            builder.Services.AddOpenApi();

            // =========================
            // CORS (allow frontend)
            // =========================
            builder.Services.AddCors(options =>
            {
                options.AddDefaultPolicy(policy =>
                {
                    policy.AllowAnyOrigin()
                          .AllowAnyHeader()
                          .AllowAnyMethod();
                });
            });

            // =========================
            // DATABASE CONTEXT
            // =========================
            builder.Services.AddDbContext<BankDbContext>(options =>
            {
                options.UseSqlServer(
                    builder.Configuration.GetConnectionString("BankDb")
                );
            });

            // =========================
            // DEPENDENCY INJECTION
            // =========================
            builder.Services.AddScoped<IBankRepository, BankRepository>();
            builder.Services.AddScoped<JwtService>();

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

                        // 👇 VERY IMPORTANT (aligns with Bank JWT claims)
                        NameClaimType = ClaimTypes.NameIdentifier,
                        RoleClaimType = ClaimTypes.Role,

                        // 👇 Recommended for backend services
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

            app.UseCors();
            app.UseAuthentication();
            app.UseAuthorization();

            app.MapControllers();
            app.Run();
        }
    }
}
