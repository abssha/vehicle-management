import { Injectable, NestMiddleware } from '@nestjs/common';
import { appendFileSync } from 'fs';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    
    const log = `${req.method} ${req.originalUrl} ${new Date().toISOString()}\n`;
    appendFileSync('log.txt',log);
    console.log(log);

    next();
  }
}
