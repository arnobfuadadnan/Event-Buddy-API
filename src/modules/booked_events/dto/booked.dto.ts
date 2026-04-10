// src/booked/dto/booked.dto.ts
import { IsNotEmpty, IsInt, IsUUID } from 'class-validator';

export class BookEventDto {
  @IsNotEmpty()
  @IsUUID()
  user_id: string ='';

  @IsNotEmpty()
  @IsUUID()
  event_id: string='';

  @IsNotEmpty()
  @IsInt()
  seats_booked: number=0;
}