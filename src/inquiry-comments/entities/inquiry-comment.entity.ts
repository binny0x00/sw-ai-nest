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
import { Inquiry } from '../../inquiries/entities/inquiry.entity';
import { User } from '../../users/entities/user.entity';

@Entity('inquiry_comments')
@Check('inquiry_comments_like_count_check', `"like_count" >= 0`)
@Check(
  'inquiry_comments_parent_not_self_check',
  `"parent_comment_id" IS NULL OR "parent_comment_id" <> "id"`,
)
@Index('idx_inquiry_comments_inquiry_id', ['inquiryId'])
@Index('idx_inquiry_comments_author_id', ['authorId'])
@Index('idx_inquiry_comments_parent_comment_id', ['parentCommentId'])
export class InquiryComment {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id!: string;

  @Column({ name: 'inquiry_id', type: 'bigint' })
  inquiryId!: string;

  @Column({ name: 'author_id', type: 'bigint' })
  authorId!: string;

  @Column({ name: 'parent_comment_id', type: 'bigint', nullable: true })
  parentCommentId!: string | null;

  @Column({ type: 'text' })
  content!: string;

  @Column({ name: 'is_answer', type: 'boolean', default: false })
  isAnswer!: boolean;

  @Column({ name: 'like_count', type: 'integer', default: 0 })
  likeCount!: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', nullable: true })
  deletedAt!: Date | null;

  @ManyToOne(() => Inquiry, (inquiry) => inquiry.comments, { nullable: false })
  @JoinColumn({ name: 'inquiry_id' })
  inquiry!: Inquiry;

  @ManyToOne(() => User, (user) => user.inquiryComments, { nullable: false })
  @JoinColumn({ name: 'author_id' })
  author!: User;

  @ManyToOne(() => InquiryComment, (comment) => comment.children, {
    nullable: true,
  })
  @JoinColumn({ name: 'parent_comment_id' })
  parentComment!: InquiryComment | null;

  @OneToMany(() => InquiryComment, (comment) => comment.parentComment)
  children!: InquiryComment[];
}
