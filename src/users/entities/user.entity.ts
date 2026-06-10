import {
  Check,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { InquiryComment } from '../../inquiry-comments/entities/inquiry-comment.entity';
import { Inquiry } from '../../inquiries/entities/inquiry.entity';

export enum UserRole {
  User = 'USER',
  Admin = 'ADMIN',
}

@Entity('users')
@Check('users_role_check', `"role" IN ('USER', 'ADMIN')`)
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id!: string;

  @Column({ name: 'user_id', type: 'varchar', length: 50, unique: true })
  userId!: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255 })
  passwordHash!: string;

  @Column({ type: 'varchar', length: 50 })
  name!: string;

  @Column({ type: 'varchar', length: 20, default: UserRole.User })
  role!: UserRole;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', nullable: true })
  deletedAt!: Date | null;

  @OneToMany(() => Inquiry, (inquiry) => inquiry.author)
  inquiries!: Inquiry[];

  @OneToMany(() => InquiryComment, (comment) => comment.author)
  inquiryComments!: InquiryComment[];
}
