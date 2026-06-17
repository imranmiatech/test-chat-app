import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { hash, compare } from 'bcryptjs';
import { sign, type SignOptions } from 'jsonwebtoken';
import { PrismaService } from '../../prisma/prisma.service';
import { SigninDto } from './dto/signin.dto';
import { SignupDto } from './dto/signup.dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async signup(signupDto: SignupDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: signupDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await hash(signupDto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        name: signupDto.name,
        email: signupDto.email,
        password: hashedPassword,
        image: signupDto.image,
      },
      omit: { password: true },
    });

    return {
      user,
      accessToken: this.createAccessToken(user.id, user.email),
    };
  }

  async signin(signinDto: SigninDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: signinDto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await compare(signinDto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { password, ...safeUser } = user;

    return {
      user: safeUser,
      accessToken: this.createAccessToken(user.id, user.email),
    };
  }

  private createAccessToken(userId: string, email: string) {
    const expiresIn = (process.env.JWT_EXPIRES_IN ||
      '7d') as SignOptions['expiresIn'];

    return sign(
      {
        sub: userId,
        email,
      },
      process.env.JWT_SECRET || 'change-this-secret',
      {
        expiresIn,
      },
    );
  }
}
