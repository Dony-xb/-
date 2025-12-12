import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from "typeorm";
import { User } from "./User";

@Entity()
export class Notification {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @ManyToOne(() => User)
  user!: User;
  @Column()
  type!: string;
  @Column({ type: "jsonb", default: {} })
  payload!: unknown;
  @Column({ default: false })
  read!: boolean;
  @CreateDateColumn()
  createdAt!: Date;
}
