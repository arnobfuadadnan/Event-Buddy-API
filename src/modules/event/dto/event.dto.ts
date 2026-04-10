// src/events/dto/event.dto.ts
import { IsString, IsNotEmpty, IsOptional, IsDateString, IsInt, IsBoolean, IsArray, IsUUID } from 'class-validator';

export class CreateEventDto {
  @IsNotEmpty()
  @IsString()
  title: string = '';

  @IsOptional()
  @IsString()
  description?: string = '';

  @IsNotEmpty()
  date: string = '';

  @IsNotEmpty()
  startTime: string = '';

  @IsNotEmpty()
  endTime: string = '';

  @IsNotEmpty()
  @IsString()
  location: string = '';

  @IsNotEmpty()
  @IsString()
  city: string = '';

  @IsNotEmpty()
  @IsString()
  state: string = '';

  @IsNotEmpty()
  @IsInt()
  maxSeats: number = 0;

  @IsOptional()
  @IsInt()
  register_seats: number = 0;

  @IsOptional()
  @IsInt()
  available_seats: number = 0;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[] = [];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;

  @IsNotEmpty()
  @IsUUID()
  createdBy: string = ''; // user ID

  @IsOptional()
  image_path?: string | null = null;
}

export class UpdateEventDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsString()
  startTime?: string;

  @IsOptional()
  @IsString()
  endTime?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsOptional()
  @IsInt()
  capacity?: number;

  @IsOptional()
  @IsInt()
  register_seats?: number;

  @IsOptional()
  @IsInt()
  available_seats?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  image_path?: string;
}
