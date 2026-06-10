import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InquiryComment } from './entities/inquiry-comment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InquiryComment])],
  exports: [TypeOrmModule],
})
export class InquiryCommentsModule {}
