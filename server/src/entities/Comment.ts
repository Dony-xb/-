import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from "typeorm";
import { User } from "./User";
import { Doc } from "./Doc";

@Entity()
export class Comment {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @ManyToOne(() => Doc)
  doc!: Doc;
  @ManyToOne(() => User)
  author!: User;
  @Column({ type: "text" })
  content!: string;
  @Column({ type: "jsonb", nullable: true })
  range!: unknown;
  @CreateDateColumn()
  createdAt!: Date;
}
