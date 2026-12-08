# Runs the prebuilt ASP.NET Core (.NET 8) publish output in this repo.
# Coolify: Build Pack = Dockerfile, Ports Exposes = 8080.
FROM mcr.microsoft.com/dotnet/aspnet:8.0

WORKDIR /app
COPY . .

ENV ASPNETCORE_URLS=http://+:8080 \
    ASPNETCORE_ENVIRONMENT=Production \
    ASPNETCORE_FORWARDEDHEADERS_ENABLED=true \
    DOTNET_RUNNING_IN_CONTAINER=true

EXPOSE 8080

ENTRYPOINT ["dotnet", "HospitalEasyWebAppication.dll"]
