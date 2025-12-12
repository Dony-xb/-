import swaggerJSDoc from "swagger-jsdoc";
const swaggerUi = require("swagger-ui-express");
import { Express } from "express";

export function setupSwagger(app: Express) {
  const options = {
    definition: {
      openapi: "3.0.0",
      info: { title: "Collab API", version: "0.1.0" }
    },
    apis: []
  };
  const spec = swaggerJSDoc(options as any);
  app.use("/api/swagger", swaggerUi.serve, swaggerUi.setup(spec));
}
