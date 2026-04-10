import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';



@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({ name: 'full_name' })
  fullName: string = '';

  @Column({ unique: true })
  email: string = '';

  @Column({ nullable: true })
  password: string = '';

  @Column({ default: 'user' })
  role: string = '';

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date = new Date();

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date = new Date();
    bookedEvents: any;

}