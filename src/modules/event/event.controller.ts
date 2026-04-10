// src/events/event.controller.ts
import { Controller, Get, Post, Body, Param, Put, Delete, NotFoundException, UseInterceptors, UploadedFile, Patch } from '@nestjs/common';
import { EventsService } from './event.service';
import { CreateEventDto, UpdateEventDto } from './dto/event.dto';
import { Event } from './entities/event.entity';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  // Create Event
  @Post()
  @UseInterceptors(FileInterceptor('file'))  
  async create(
    @Body() createEventDto: CreateEventDto,
    @UploadedFile() file: Express.Multer.File
  )
   {
    return this.eventsService.create(createEventDto, file);
    
  }

  // Get All Events
  @Get()
  async findAll(): Promise<Event[]> {
    return this.eventsService.findAll();
  }

  // Get Single Event
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Event> {
    const event = await this.eventsService.findOne(id);
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  // Update Event
  @Patch(':id')
  @UseInterceptors(FileInterceptor('image_path'))
  async update(
    @Param('id') id: string,
    @Body() updateEventDto: UpdateEventDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<Event> {

    

    if (file) {
      console.log('File uploaded:', file);
      updateEventDto.image_path = file.path;
    }

    const event = await this.eventsService.update(id, updateEventDto);

    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  // Delete Event
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ message: string }> {
    await this.eventsService.remove(id);
    return { message: 'Event deleted successfully' };
  }
}
