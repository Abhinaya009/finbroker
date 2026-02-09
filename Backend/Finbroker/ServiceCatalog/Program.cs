using Microsoft.EntityFrameworkCore;
using ServiceCatalog.Data;
using ServiceCatalog.Repositories;
using ServiceCatalog.Repositories.Interfaces;

namespace ServiceCatalog
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            // Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
            builder.Services.AddOpenApi();
            builder.Services.AddDbContext<ServiceCatalogDbContext>(options =>
                options.UseSqlServer(
                    builder.Configuration.GetConnectionString("ServiceCatalogDb")
                ));
            builder.Services.AddScoped<IBankServiceRepository, BankServiceRepository>();

            builder.Services.AddScoped<IServiceApplicationRepository, ServiceApplicationRepository>();

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
