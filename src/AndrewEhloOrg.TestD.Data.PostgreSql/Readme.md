## Package manager
```
Add-Migration Initial -Context AndrewEhloOrg.TestD.Data.Repositories.TestDDbContext -Project AndrewEhloOrg.TestD.Data.PostgreSql -StartupProject AndrewEhloOrg.TestD.Data.PostgreSql -OutputDir Migrations -Verbose -Debug
```

### Entity Framework Core Commands
```
dotnet tool install --global dotnet-ef --version 8.*
```

**Generate Migrations**
```
dotnet ef migrations add Initial -- "{connection string}"
dotnet ef migrations add Update1 -- "{connection string}"
dotnet ef migrations add Update2 -- "{connection string}"
```
etc..

**Apply Migrations**
```
dotnet ef database update -- "{connection string}"
```
