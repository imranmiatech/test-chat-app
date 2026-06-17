import { ApiProperty } from '@nestjs/swagger';

export class SigninDto {
  @ApiProperty({ example: 'imran@example.com' })
  email!: string;

  @ApiProperty({ example: 'password123' })
  password!: string;
}
