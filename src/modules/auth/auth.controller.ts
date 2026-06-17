import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { SigninDto } from './dto/signin.dto';
import { SignupDto } from './dto/signup.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiBody({ type: SignupDto })
  @ApiOkResponse({ description: 'User created and auth cookie set' })
  async signup(@Body() signupDto: SignupDto, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.signup(signupDto);
    this.setAuthCookie(res, result.accessToken);

    return {
      message: 'Signup successful',
      user: result.user,
    };
  }

  @Post('signin')
  @HttpCode(200)
  @ApiBody({ type: SigninDto })
  @ApiOkResponse({ description: 'User signed in and auth cookie set' })
  async signin(@Body() signinDto: SigninDto, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.signin(signinDto);
    this.setAuthCookie(res, result.accessToken);

    return {
      message: 'Signin successful',
      user: result.user,
    };
  }

  @Post('signout')
  @HttpCode(200)
  @ApiOkResponse({ description: 'Auth cookie cleared' })
  signout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('access_token');

    return {
      message: 'Signout successful',
    };
  }

  private setAuthCookie(res: Response, accessToken: string) {
    res.cookie('access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }
}
