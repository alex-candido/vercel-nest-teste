import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { databaseOptions } from './database.js';
import { VisitsModule } from './visits/visits.module.js';

@Module({
  imports: [TypeOrmModule.forRoot(databaseOptions()), VisitsModule],
  controllers: [AppController],
})
export class AppModule {}
