import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { User } from "./User";
import { Doc } from "./Doc";

@Entity()
export class Task {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @ManyToOne(() => Doc)
  doc!: Doc;
  @Column()
  title!: string;
  @ManyToOne(() => User)
  assignee!: User;
  @Column({ default: "open" })
  status!: string;
  @Column({ type: "timestamptz", nullable: true })
  dueAt!: Date | null;
  @CreateDateColumn()
  createdAt!: Date;
  @UpdateDateColumn()
  updatedAt!: Date;
}
