// src/booked/booked.module.ts
import { Module } from '@nestjs/common';
import { BookedController } from './booked.controller';
import { BookedService } from './booked.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookedEvent } from './entities/booked.entity';
import { Event } from '../event/entities/event.entity'; 
import { User } from '../user/entities/user.entity'; 
@Module({
  imports: [TypeOrmModule.forFeature([BookedEvent, Event, User])],
  controllers: [BookedController],
  providers: [BookedService],
})
export class BookedModule {}
