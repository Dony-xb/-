import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "./config/env";
import { User } from "./entities/User";
import { Role } from "./entities/Role";
import { Doc } from "./entities/Doc";
import { Comment } from "./entities/Comment";
import { Task } from "./entities/Task";
import { Notification } from "./entities/Notification";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.db.host,
  port: env.db.port,
  username: env.db.user,
  password: env.db.pass,
  database: env.db.name,
  synchronize: true,
  logging: false,
  entities: [User, Role, Doc, Comment, Task, Notification]
});
