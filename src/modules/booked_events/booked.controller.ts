// src/booked/controllers/booked.controller.ts
import { Controller, Post, Body, Get, Param, NotFoundException, Delete } from '@nestjs/common';
import { BookEventDto } from '../booked_events/dto/booked.dto'
import { BookedService } from './booked.service';
import { BookedEvent } from './entities/booked.entity';

@Controller('booked-events')
export class BookedController {
  constructor(private readonly bookedService: BookedService) {}

  @Post()
  async bookEvent(@Body() bookEventDto: BookEventDto) {
    return this.bookedService.bookEvent(bookEventDto);
  }
  
  @Get()
  async findAll(): Promise<BookedEvent[]> {
    return this.bookedService.findAll();
  }

  @Get('user/:userId')
  async findByUserId(@Param('userId') userId: string): Promise<BookedEvent[]> {
    return this.bookedService.findByUserId(userId);
  }

  
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<BookedEvent> {
    const booking = await this.bookedService.findOne(id);
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ message: string }> {
    await this.bookedService.remove(id);
    return { message: 'Booking deleted successfully' };
  }
}
