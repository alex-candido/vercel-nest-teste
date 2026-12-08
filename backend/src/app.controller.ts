import { Controller, Get, Query } from '@nestjs/common';

@Controller('api')
export class AppController {
  @Get('status')
  status() {
    return {
      app: 'vercel-nest-teste',
      node: process.version,
      upSeconds: Math.floor(process.uptime()),
    };
  }

  @Get('hello')
  hello(@Query('nome') nome = 'mundo') {
    return { mensagem: `Olá, ${nome}!` };
  }
}
