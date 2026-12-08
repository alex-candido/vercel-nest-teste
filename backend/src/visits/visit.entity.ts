import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('nest_visits')
export class Visit {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id!: string;

  @Column({ name: 'visited_at', type: 'timestamptz' })
  visitedAt!: Date;
}
