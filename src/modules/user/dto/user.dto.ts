import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsOptional,
} from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  fullName: string = '';

  @IsNotEmpty()
  @IsEmail()
  email: string = '';

  @IsNotEmpty()
  @MinLength(6)
  password: string = '';

  @IsOptional()
  @IsString()
  role?: string;
}

export class UpdateUserDto {
  @IsOptional()
  fullName?: string = '';

  @IsOptional()
  email?: string = '';

  @IsOptional()
  password?: string = '';

  @IsOptional()
  role?: string;
}