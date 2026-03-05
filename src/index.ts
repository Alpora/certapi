import { fromHono } from "chanfana";
import { Hono } from "hono";
import { DomainCreate } from "./endpoints/domains/domainCreate";
import { DomainDelete } from "./endpoints/domains/domainDelete";
import { DomainRead } from "./endpoints/domains/domainRead";
import { DomainList } from "./endpoints/domains/domainList";

// Start a Hono app
const app = new Hono<{ Bindings: Env }>();

// Setup OpenAPI registry
const openapi = fromHono(app, {
	docs_url: "/",
});

// Register OpenAPI endpoints
openapi.get("/api/domain", DomainList);
openapi.post("/api/domain", DomainCreate);
openapi.get("/api/domain/:uuid", DomainRead);
openapi.delete("/api/domain/:uuid", DomainDelete);

// You may also register routes for non OpenAPI directly on Hono
// app.get('/test', (c) => c.text('Hono!'))

// Export the Hono app
export default app;
