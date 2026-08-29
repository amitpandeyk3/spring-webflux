# Data Provider

Reactive Spring Boot data-provider service using WebFlux, Reactive MongoDB, embedded MongoDB for local runs, and R2DBC H2 as the reactive alternative to blocking JDBC.
Front end is in react with react-redux and react-router

## Run Backend

```powershell
mvn spring-boot:run
```

The service starts on `http://localhost:8080`.

## Run Frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

The React customer console starts on `http://localhost:5173` and proxies `/api` requests to the WebFlux backend on `http://localhost:8080`.

## Endpoints

```http
GET    /api/customers
GET    /api/customers?status=ACTIVE
GET    /api/customers/stream
GET    /api/customers/{id}
POST   /api/customers
PUT    /api/customers/{id}
DELETE /api/customers/{id}
GET    /api/relational/health
GET    /actuator/health
```

Example create request:

```json
{
  "name": "Margaret Hamilton",
  "email": "margaret@example.com",
  "status": "active"
}
```

## Notes

JDBC itself is blocking, so a WebFlux application should use reactive drivers instead. This project uses Reactive MongoDB for the main embedded data store and includes R2DBC H2 at `/api/relational/health` to demonstrate the reactive relational equivalent.
