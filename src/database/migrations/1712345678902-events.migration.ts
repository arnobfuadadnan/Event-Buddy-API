import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateEvents1712345678902 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "events",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: 'uuid_generate_v4()',
          },
          {
            name: "title",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "description",
            type: "text",
            isNullable: true,
          },
          {
            name: "date",
            type: "timestamp",
            isNullable: false,
          },
          {
            name: "start_time",
            type: "timestamp",
            isNullable: false,
          },
          {
            name: "end_time",
            type: "timestamp",
            isNullable: false,
          },
          {
            name: "location",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "city",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "state",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "capacity",
            type: "int",
            isNullable: false,
          },
          {
            name: "register_seats",
            type: "int",
            isNullable: true,
          },
          {
            name: "available_seats",
            type: "int",
            isNullable: false,
          },
          {
            name: "tags",
            type: "json",
            isNullable: true,
            comment: "Array of tags like ['Tech', 'Conference', 'AI']",
          },
          {
            name: "is_active",
            type: "boolean",
            default: true,
            isNullable: false,
          },
          {
            name: "created_by",
            type: "uuid",
            isNullable: false,
          },
          {
            name: "created_at",
            type: "timestamp",
            isNullable: true,
            default: "CURRENT_TIMESTAMP(6)",
          },
          {
            name: "updated_at",
            type: "timestamp",
            isNullable: true,
            default: "CURRENT_TIMESTAMP(6)",
          },
          {
            name: "image_path",
            type: "varchar",
            isNullable: true,
          },

        ],
        foreignKeys: [
          {
            columnNames: ["created_by"],
            referencedTableName: "users",
            referencedColumnNames: ["id"],
            onDelete: "CASCADE",
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("events", true);
  }
}