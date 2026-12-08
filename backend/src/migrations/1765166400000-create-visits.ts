import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateVisits1765166400000 implements MigrationInterface {
  async up(queryRunner: QueryRunner) {
    await queryRunner.query(
      'CREATE TABLE nest_visits (id BIGSERIAL PRIMARY KEY, visited_at TIMESTAMPTZ NOT NULL)',
    );
  }

  async down(queryRunner: QueryRunner) {
    await queryRunner.query('DROP TABLE nest_visits');
  }
}
