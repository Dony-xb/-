import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Role } from "./Role";

@Entity()
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @Column({ unique: true, nullable: true })
  email!: string | null;
  @Column({ unique: true, nullable: true })
  phone!: string | null;
  @Column()
  passwordHash!: string;
  @Column({ nullable: true })
  name!: string | null;
  @Column({ nullable: true })
  avatarUrl!: string | null;
  @ManyToMany(() => Role)
  @JoinTable()
  roles!: Role[];
  @CreateDateColumn()
  createdAt!: Date;
  @UpdateDateColumn()
  updatedAt!: Date;
}
