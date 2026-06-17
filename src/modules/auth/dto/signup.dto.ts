import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SignupDto {
  @ApiProperty({ example: 'Imran Mia' })
  name!: string;

  @ApiProperty({ example: 'imran@example.com' })
  email!: string;

  @ApiProperty({ example: 'password123' })
  password!: string;

  @ApiPropertyOptional({ example: 'https://example.com/avatar.png' })
  image?: string;
}
