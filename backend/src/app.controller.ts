import { Controller, Get, Query } from '@nestjs/common';

const startedAt = Date.now();

@Controller('api')
export class AppController {
  @Get('status')
  status() {
    return {
      app: 'vercel-nest-teste',
      node: process.version,
      upSeconds: Math.floor((Date.now() - startedAt) / 1000),
    };
  }

  @Get('hello')
  hello(@Query('nome') nome = 'mundo') {
    return { mensagem: `Olá, ${nome}!` };
  }
}
