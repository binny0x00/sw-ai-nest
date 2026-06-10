import {
  Check,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { InquiryComment } from '../../inquiry-comments/entities/inquiry-comment.entity';
import { InquiryTag } from '../../inquiry-tags/entities/inquiry-tag.entity';
import { User } from '../../users/entities/user.entity';

export enum InquiryStatus {
  Pending = 'PENDING',
  Answered = 'ANSWERED',
}

@Entity('inquiries')
@Check('inquiries_status_check', `"status" IN ('PENDING', 'ANSWERED')`)
@Check('inquiries_view_count_check', `"view_count" >= 0`)
@Index('idx_inquiries_author_id', ['authorId'])
@Index('idx_inquiries_tag_id', ['tagId'])
@Index('idx_inquiries_status', ['status'])
@Index('idx_inquiries_title', ['title'])
export class Inquiry {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id!: string;

  @Column({ name: 'author_id', type: 'bigint' })
  authorId!: string;

  @Column({ name: 'tag_id', type: 'bigint' })
  tagId!: string;

  @Column({ type: 'varchar', length: 200 })
  title!: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ type: 'varchar', length: 20, default: InquiryStatus.Pending })
  status!: InquiryStatus;

  @Column({ name: 'is_pinned', type: 'boolean', default: false })
  isPinned!: boolean;

  @Column({ name: 'view_count', type: 'integer', default: 0 })
  viewCount!: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', nullable: true })
  deletedAt!: Date | null;

  @ManyToOne(() => User, (user) => user.inquiries, { nullable: false })
  @JoinColumn({ name: 'author_id' })
  author!: User;

  @ManyToOne(() => InquiryTag, (tag) => tag.inquiries, { nullable: false })
  @JoinColumn({ name: 'tag_id' })
  tag!: InquiryTag;

  @OneToMany(() => InquiryComment, (comment) => comment.inquiry)
  comments!: InquiryComment[];
}
