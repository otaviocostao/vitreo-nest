import { PartialType } from '@nestjs/swagger';
import { CreateCashEntryDto } from './create-cash-entry.dto';

export class UpdateCashEntryDto extends PartialType(CreateCashEntryDto) {}
