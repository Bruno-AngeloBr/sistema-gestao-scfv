
# Etapa de compilação
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["APIWeb-SCFV.csproj", "./"]
RUN dotnet restore "APIWeb-SCFV.csproj"

COPY . .
RUN dotnet publish "APIWeb-SCFV.csproj" -c Release -o /app/publish

# Etapa de execução
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_HTTP_PORTS=10000

EXPOSE 10000

ENTRYPOINT ["dotnet", "APIWeb-SCFV.dll"]
