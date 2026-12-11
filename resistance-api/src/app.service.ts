import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getHealth(): Record<string, string> {
    return {
      status: 'ok',
    };
  }
}