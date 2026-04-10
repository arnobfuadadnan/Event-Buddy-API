// src/events/event.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto, UpdateEventDto } from './dto/event.dto';
import { User } from '../user/entities/user.entity';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import * as multer from 'multer';
import * as sharp from 'sharp';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private eventRepository: Repository<Event>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}


async create(createEventDto: CreateEventDto, file: Express.Multer.File): Promise<Event> {
  const { createdBy: userId, maxSeats, ...rest } = createEventDto;

  let imagePath: string | null = null;

  if (file) {
    console.log(file);
    
    const fileName = `${uuidv4()}.jpeg`;
    
    const filePath = path.join(process.cwd(), 'public', 'uploads', fileName);
    
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    
    fs.writeFileSync(filePath, file.buffer);
    
    imagePath = `/uploads/${fileName}`; 
    rest.image_path = imagePath;
    
    console.log('file saved at...', filePath);
  }

  const user = await this.userRepository.findOneBy({ id: userId });
  if (!user) throw new NotFoundException('User not found');
  

  console.log(rest);
  
  const newEvent = this.eventRepository.create({
    ...rest,
    createdBy: user,
  });
  
  return await this.eventRepository.save(newEvent);
}

  // Get All Events
  findAll(): Promise<Event[]> {
    return this.eventRepository.find({ relations: ['createdBy'] });
  }

  // Get Single Event
  async findOne(id: string): Promise<Event> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: ['createdBy'],
    });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  // Update Event
  async update(id: string, updateEventDto: UpdateEventDto): Promise<Event> {
    const event = await this.findOne(id);
    
    if (!event) throw new NotFoundException('Event not found')
    Object.assign(event, updateEventDto);
    console.log(updateEventDto)
    return this.eventRepository.save(event);
  }

  // Delete Event
  async remove(id: string): Promise<void> {
    const event = await this.findOne(id);
    await this.eventRepository.remove(event);
  }
}
