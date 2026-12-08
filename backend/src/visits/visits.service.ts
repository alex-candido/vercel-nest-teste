import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
import { Visit } from './visit.entity.js';

@Injectable()
export class VisitsService {
  constructor(@InjectRepository(Visit) private readonly visits: Repository<Visit>) {}

  async register() {
    const visit = await this.visits.save(this.visits.create({ visitedAt: new Date() }));
    return { visita: Number(visit.id), total: await this.visits.count() };
  }
}
