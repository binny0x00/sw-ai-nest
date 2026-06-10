import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InquiryTag } from './entities/inquiry-tag.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InquiryTag])],
  exports: [TypeOrmModule],
})
export class InquiryTagsModule {}
