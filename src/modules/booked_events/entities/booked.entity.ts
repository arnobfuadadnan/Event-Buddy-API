// src/booked/entities/booked.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Event } from '../../event/entities/event.entity'; 

@Entity('booked_events')
export class BookedEvent {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({ type: 'uuid', name: 'user_id' })
  userId: string= '';

  @Column({ type: 'uuid', name: 'event_id' })
  eventId: string= '';

  @Column({ type: 'int' , name: 'seats_booked'})
  seatsBooked: number=0;

  @ManyToOne(() => User, (user) => user.bookedEvents, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user!: User;

  @ManyToOne(() => Event, (event) => event.bookedEvents, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'event_id' })
    event!: Event;
}
