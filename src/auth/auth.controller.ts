import { Controller, Get, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDTO } from './dto/register.dto.ts/register.dto';
import { LoginDTO } from './dto/login.dto.ts/login.dto';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService:AuthService
    ){}

    @Post('register')
    async postRegisterationDetails(@Body() registerUser:RegisterDTO){
        return await this.authService.createRegistrationDetails(registerUser);
    }

    @Post('login')
    async postLoginDetails(@Body() loginUser:LoginDTO){
        return await this.authService.loginUser(loginUser);
    }
}
