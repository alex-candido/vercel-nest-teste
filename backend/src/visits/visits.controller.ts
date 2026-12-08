import { Controller, Post } from '@nestjs/common';
import { VisitsService } from './visits.service.js';

@Controller('api/visitas')
export class VisitsController {
  constructor(private readonly visits: VisitsService) {}

  @Post()
  register() {
    return this.visits.register();
  }
}
