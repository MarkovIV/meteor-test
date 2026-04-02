import {
  BaseEntity,
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('customers')
export class Customer extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  fname!: string;

  @Column({ type: 'varchar', length: 255 })
  lname!: string;

  @Column({ name: 'position_id', type: 'int', unsigned: true })
  positionId!: number;
}
