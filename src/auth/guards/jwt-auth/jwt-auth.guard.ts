import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

interface JWTPayload{
  sub:string,
  email:string,
  role:string
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService : JwtService){}

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> 
  {
    const request = context.switchToHttp().getRequest<{
      headers : {authorization?:string},
      user?:JWTPayload
    }>();

    const authHeader = request.headers.authorization;
    const [type, token] = authHeader?.split(' ') ?? [];

    if(type!=='Bearer' || !token){
      throw new UnauthorizedException('Access token missing');
    }

    try{
      const payload = await this.jwtService.verifyAsync<JWTPayload>(token);
      request.user=payload;
    }catch{
      throw new UnauthorizedException('Invalid or expired token');
    }

    return true;
  }
}
