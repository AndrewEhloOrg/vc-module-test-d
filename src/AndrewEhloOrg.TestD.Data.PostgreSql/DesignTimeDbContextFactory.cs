using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using AndrewEhloOrg.TestD.Data.Repositories;

namespace AndrewEhloOrg.TestD.Data.PostgreSql;

public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<TestDDbContext>
{
    public TestDDbContext CreateDbContext(string[] args)
    {
        var builder = new DbContextOptionsBuilder<TestDDbContext>();
        var connectionString = args.Length != 0 ? args[0] : "Server=localhost;Username=virto;Password=virto;Database=VirtoCommerce3;";

        builder.UseNpgsql(
            connectionString,
            options => options.MigrationsAssembly(typeof(PostgreSqlDataAssemblyMarker).Assembly.GetName().Name));

        return new TestDDbContext(builder.Options);
    }
}
