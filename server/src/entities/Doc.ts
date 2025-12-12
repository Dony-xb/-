import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { User } from "./User";

@Entity()
export class Doc {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @Column()
  title!: string;
  @Column({ type: "jsonb", default: {} })
  content!: unknown;
  @ManyToOne(() => User)
  owner!: User;
  @CreateDateColumn()
  createdAt!: Date;
  @UpdateDateColumn()
  updatedAt!: Date;
}
