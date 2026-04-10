import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateBookedEventsTable1712345678903 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "booked_events",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: 'uuid_generate_v4()',
          },
          {
            name: "user_id",
            type: "uuid",
          },
          {
            name: "event_id",
            type: "uuid",
          },
          {
            name: "seats_booked",
            type: "int",
            isNullable: false,
          },
        ],
        foreignKeys: [
          {
            columnNames: ["user_id"],
            referencedTableName: "users",
            referencedColumnNames: ["id"],
            onDelete: "CASCADE",
          },
          {
            columnNames: ["event_id"],
            referencedTableName: "events",
            referencedColumnNames: ["id"],
            onDelete: "CASCADE",
          },
        ],
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("booked_events", true);
  }
}
