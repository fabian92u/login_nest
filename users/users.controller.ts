import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('auth')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  register(@Body() body) {
    return this.usersService.register(body);
  }

  @Post('login')
  login(@Body() body) {
    return this.usersService.login(body.email, body.password);
  }

  @Post('change-password')
  change(@Body() body) {
    return this.usersService.changePassword(
      body.email,
      body.current_password,
      body.new_password
    );
  }
}