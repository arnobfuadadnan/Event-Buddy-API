import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';


@Entity('events')
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column()
  title: string = '';

  @Column({ nullable: true })
  description: string = '';

  @Column({ type: 'timestamp' })
  date: Date = new Date();

  @Column({ type: 'timestamp', name: 'start_time' })
  startTime:Date = new Date();

  @Column({ type: 'timestamp', name: 'end_time' })
  endTime: Date = new Date();

  @Column()
  location: string = '';

  @Column()
  city: string = '';

  @Column()
  state: string = '';

  @Column({ type: 'int', name: 'capacity' })
  capacity: number = 0;

  @Column({ type: 'int', name: 'available_seats' })
  availableSeats: number = 0;

  @Column({ type: 'int', name: 'register_seats' ,default:0 })
  register_seats: number = 0;

  @Column({ type: 'json', nullable: true })
  tags: string[] = [];

  @Column({ default: true, name: 'is_active' })
  isActive: boolean = true;

  // Relation to User
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'created_by' })
  createdBy: User | undefined;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date = new Date();

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date = new Date();

  @Column({ type: 'varchar', nullable: true })  
  image_path: string | null = null;
    bookedEvents: any;
}
