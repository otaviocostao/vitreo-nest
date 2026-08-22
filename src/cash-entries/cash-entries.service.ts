import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CashEntry } from './entities/cash-entry.entity';
import { CreateCashEntryDto } from './dto/create-cash-entry.dto';
import { UpdateCashEntryDto } from './dto/update-cash-entry.dto';

@Injectable()
export class CashEntriesService {
  constructor(
    @InjectRepository(CashEntry)
    private readonly cashEntryRepository: Repository<CashEntry>,
  ) {}

  async create(createCashEntryDto: CreateCashEntryDto): Promise<CashEntry> {
    const entry = this.cashEntryRepository.create({
      ...createCashEntryDto,
      installments: createCashEntryDto.installments ?? 1,
    });
    return await this.cashEntryRepository.save(entry);
  }

  async findAll(
    startDate?: string,
    endDate?: string,
    search?: string,
  ): Promise<CashEntry[]> {
    const queryBuilder = this.cashEntryRepository
      .createQueryBuilder('cashEntry')
      .leftJoinAndSelect('cashEntry.customer', 'customer');

    if (startDate) {
      queryBuilder.andWhere('cashEntry.entryDate >= :startDate', { startDate });
    }

    if (endDate) {
      queryBuilder.andWhere('cashEntry.entryDate <= :endDate', { endDate });
    }

    if (search && search.trim() !== '') {
      queryBuilder.andWhere(
        '(cashEntry.clientName ILIKE :search OR cashEntry.description ILIKE :search)',
        { search: `%${search.trim()}%` },
      );
    }

    queryBuilder.orderBy('cashEntry.entryDate', 'DESC');
    queryBuilder.addOrderBy('cashEntry.createdAt', 'DESC');

    return await queryBuilder.getMany();
  }

  async findOne(id: string): Promise<CashEntry> {
    const entry = await this.cashEntryRepository.findOne({
      where: { id },
      relations: ['customer'],
    });

    if (!entry) {
      throw new NotFoundException(`Lançamento de caixa com ID ${id} não encontrado.`);
    }

    return entry;
  }

  async update(id: string, updateCashEntryDto: UpdateCashEntryDto): Promise<CashEntry> {
    const entry = await this.findOne(id);
    Object.assign(entry, updateCashEntryDto);
    return await this.cashEntryRepository.save(entry);
  }

  async remove(id: string): Promise<void> {
    const entry = await this.findOne(id);
    await this.cashEntryRepository.remove(entry);
  }
}
