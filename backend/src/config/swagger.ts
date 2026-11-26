import swaggerJSDoc from "swagger-jsdoc";
import { env } from "./env";

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Real Estate Listing Platform API",
      version: "1.0.0",
      description:
        "REST API for the Real Estate Listing Platform - auth, property CRUD, image upload, search, similar properties, and inquiries.",
    },
    servers: [{ url: `http://localhost:${env.PORT}`, description: "Local development" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Short-lived access token from /api/auth/login or /api/auth/register.",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "string", example: "cklk3j2x50000qzrmgivwxyz" },
            name: { type: "string", example: "Jane Doe" },
            email: { type: "string", format: "email", example: "jane@example.com" },
          },
        },
        PropertyImage: {
          type: "object",
          properties: {
            id: { type: "string" },
            url: { type: "string", format: "uri" },
            publicId: { type: "string" },
            order: { type: "integer" },
          },
        },
        Property: {
          type: "object",
          properties: {
            id: { type: "string" },
            title: { type: "string" },
            description: { type: "string" },
            city: { type: "string" },
            locality: { type: "string" },
            address: { type: "string" },
            price: { type: "string", description: "Decimal serialized as a string" },
            propertyType: {
              type: "string",
              enum: ["APARTMENT", "VILLA", "INDEPENDENT_HOUSE", "PLOT", "COMMERCIAL"],
            },
            bedrooms: { type: "integer" },
            bathrooms: { type: "integer" },
            area: { type: "integer" },
            furnishingStatus: {
              type: "string",
              enum: ["UNFURNISHED", "SEMI_FURNISHED", "FULLY_FURNISHED"],
            },
            status: { type: "string", enum: ["ACTIVE", "SOLD", "RENTED", "INACTIVE"] },
            createdAt: { type: "string", format: "date-time" },
            images: { type: "array", items: { $ref: "#/components/schemas/PropertyImage" } },
            owner: {
              type: "object",
              properties: { id: { type: "string" }, name: { type: "string" } },
            },
          },
        },
        Inquiry: {
          type: "object",
          properties: {
            id: { type: "string" },
            propertyId: { type: "string" },
            senderId: { type: "string" },
            message: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
            sender: {
              type: "object",
              properties: { id: { type: "string" }, name: { type: "string" } },
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            status: { type: "string", example: "error" },
            message: { type: "string", example: "Something went wrong" },
          },
        },
      },
      responses: {
        Unauthorized: {
          description: "Missing or invalid access token",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
        Forbidden: {
          description: "Authenticated, but not permitted to perform this action",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
        NotFound: {
          description: "Resource not found",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
        ValidationError: {
          description: "Request body/query failed validation",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
});

export default swaggerSpec;
