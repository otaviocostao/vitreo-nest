import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CashEntriesService } from './cash-entries.service';
import { CashEntriesController } from './cash-entries.controller';
import { CashEntry } from './entities/cash-entry.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CashEntry])],
  controllers: [CashEntriesController],
  providers: [CashEntriesService],
  exports: [CashEntriesService],
})
export class CashEntriesModule {}
