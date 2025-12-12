import dotenv from "dotenv";
dotenv.config();
export const env = {
  port: parseInt(process.env.PORT || "3000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  jwtSecret: process.env.JWT_SECRET || "",
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || "",
  db: {
    host: process.env.DB_HOST || "",
    port: parseInt(process.env.DB_PORT || "5432", 10),
    user: process.env.DB_USER || "",
    pass: process.env.DB_PASS || "",
    name: process.env.DB_NAME || "collab_app"
  }
};
