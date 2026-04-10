// src/booked/services/booked.service.ts
import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookEventDto } from './dto/booked.dto';
import { BookedEvent } from './entities/booked.entity';
import { Event } from '../event/entities/event.entity';
import { User } from '../user/entities/user.entity';


@Injectable()
export class BookedService {
  constructor(
    @InjectRepository(BookedEvent)
    private readonly bookedEventRepository: Repository<BookedEvent>,
    
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
    
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

    async bookEvent(bookEventDto: BookEventDto): Promise<BookedEvent> {
    try {
        console.log('Raw DTO:', bookEventDto);

        const userId = bookEventDto.user_id;
        const eventId = bookEventDto.event_id;
        const seatsBooked = bookEventDto.seats_booked;

        console.log("Parsed data:", { userId, eventId, seatsBooked });

        if (!userId || !eventId || seatsBooked === undefined) {
        throw new BadRequestException('Missing required booking data');
        }

        // Validate user exists
        const user = await this.userRepository.findOne({ 
        where: { id: userId } 
        });
        if (!user) {
        throw new NotFoundException('User not found');
        }

        // Validate event exists
        const event = await this.eventRepository.findOne({ 
        where: { id: eventId } 
        });
        if (!event) {
        throw new NotFoundException('Event not found');
        }

        console.log('Found event:', event);

        // Check if seats are available
        if (seatsBooked <= 0) {
        throw new BadRequestException('Number of seats must be greater than 0');
        }

        if(event.register_seats==null){
            event.register_seats=0
        }
        const availableSeats = event.capacity - event.register_seats;
        
        console.log("Total available seats:", availableSeats);

        if (seatsBooked > availableSeats) {
        throw new ConflictException(`Only ${availableSeats} seats available`);
        }

        const bookedEvent = this.bookedEventRepository.create({
        userId: userId,
        eventId: eventId,
        seatsBooked: seatsBooked,
        });

        console.log('Booked event entity:', bookedEvent);

        const savedBooking = await this.bookedEventRepository.save(bookedEvent);
        console.log('Successfully saved booking:', savedBooking);

        await this.updateEventRegisteredSeats(eventId);

        return savedBooking;
    } catch (error: any) {
        console.error('Error in bookEvent method:', error);
        throw error;
    }
  }

  async findAll(): Promise<BookedEvent[]> {
    return this.bookedEventRepository.find({
      relations: ['user', 'event']
    });
  }

  async findByUserId(userId: string): Promise<any[]> {
  const bookedEvents = await this.bookedEventRepository.find({
    where: { userId },
    relations: ['event'],
  });

  // Map to return the correct field names
  return bookedEvents.map(booking => ({
    id: booking.id,
    event_id: booking.eventId,
    seats_booked: booking.seatsBooked,
    event: {
      id: booking.event.id,
      title: booking.event.title,
      date: booking.event.date,
      startTime: booking.event.startTime,
      endTime: booking.event.endTime,
      location: booking.event.location,
      capacity: booking.event.capacity
    }
  }));
}

  async findOne(id: string): Promise<BookedEvent> {
    const booking = await this.bookedEventRepository.findOne({
      where: { id },
      relations: ['user', 'event']
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }


  async remove(id: string): Promise<void> {
    const booking = await this.findOne(id);
    
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

  
    const eventId = booking.eventId;

    await this.bookedEventRepository.remove(booking);

    await this.updateEventRegisteredSeats(eventId);
  }

  
  private async getTotalBookedSeats(eventId: string): Promise<number> {
    const result = await this.bookedEventRepository
      .createQueryBuilder('bookedEvent')
      .select('SUM(bookedEvent.seatsBooked)', 'total')
      .where('bookedEvent.eventId = :eventId', { eventId })
      .getRawOne();

    return parseInt(result.total) || 0;
  }

  private async updateEventRegisteredSeats(eventId: string): Promise<void> {
  const totalBookedSeats = await this.getTotalBookedSeats(eventId);
  
  const event = await this.eventRepository.findOne({ where: { id: eventId } });
  if (!event) {
    throw new NotFoundException('Event not found');
  }

  await this.eventRepository.update(eventId, {
    register_seats: totalBookedSeats
  });
}

  async getEventBookingStats(eventId: string): Promise<{ totalBooked: number; availableSeats: number }> {
    const event = await this.eventRepository.findOne({ where: { id: eventId } });
    if (!event) {
      throw new NotFoundException('Event not found');
    }

    const totalBooked = await this.getTotalBookedSeats(eventId);
    const availableSeats = event.capacity- totalBooked;

    return {
      totalBooked,
      availableSeats
    };
  }
}