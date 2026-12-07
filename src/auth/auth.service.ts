import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDTO } from './dto/register.dto.ts/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDTO } from './dto/login.dto.ts/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly prismaService:PrismaService,
        private readonly jwtService:JwtService
    ){}

    async createRegistrationDetails(registerUser:RegisterDTO){
        const {name, email, password, role} = registerUser;

        const existingEmail = await this.prismaService.user.findUnique({
            where:{
                email
            }
        })

        if(existingEmail){
            throw new ConflictException('User with this email already exists');
        }

        const saltRounds = 12;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        const user = await this.prismaService.user.create({
            data:{
                name,
                email,
                passwordHash,
                role
            },
            omit:{
                passwordHash:true
            }
        });

        return {
            success:true,
            message:'User created successfully',
            data:user
        }
    }

    async loginUser(loginUser:LoginDTO){
        const {email, password} = loginUser;

        const user = await this.prismaService.user.findUnique({
            where:{email}
        })

        if(!user){
            throw new UnauthorizedException('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(password,user.passwordHash);

        if(!isPasswordValid){
            throw new UnauthorizedException('Invalid email or password');
        }
  
        const payLoad = {
            sub:user.id,
            email:user.email,
            role:user.role
        }

        const accessToken = await this.jwtService.signAsync(payLoad);

        return{
            success:true,
            message:'User logged in successfully',
            data:{
                accessToken,
                user:{
                    name:user.name,
                    email:user.email,
                    role:user.role
                }
            }
        }
    }
}
