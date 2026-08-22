import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CashEntriesService } from './cash-entries.service';
import { CreateCashEntryDto } from './dto/create-cash-entry.dto';
import { UpdateCashEntryDto } from './dto/update-cash-entry.dto';
import { CashEntry } from './entities/cash-entry.entity';

@ApiBearerAuth()
@ApiTags('cash-entries')
@Controller('cash-entries')
export class CashEntriesController {
  constructor(private readonly cashEntriesService: CashEntriesService) {}

  @Post()
  @ApiOperation({ summary: 'Registra um novo recebimento no caixa' })
  @ApiCreatedResponse({
    description: 'O recebimento foi registrado com sucesso.',
    type: CashEntry,
  })
  create(@Body() createCashEntryDto: CreateCashEntryDto) {
    return this.cashEntriesService.create(createCashEntryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista recebimentos do caixa com filtros opcionais' })
  @ApiQuery({ name: 'startDate', required: false, description: 'Data inicial (YYYY-MM-DD)' })
  @ApiQuery({ name: 'endDate', required: false, description: 'Data final (YYYY-MM-DD)' })
  @ApiQuery({ name: 'search', required: false, description: 'Termo de busca por cliente ou observação' })
  @ApiOkResponse({
    description: 'Lista de recebimentos cadastrados.',
    type: [CashEntry],
  })
  findAll(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('search') search?: string,
  ) {
    return this.cashEntriesService.findAll(startDate, endDate, search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um lançamento de caixa pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do lançamento (UUID)', format: 'uuid' })
  @ApiOkResponse({ description: 'Detalhes do lançamento.', type: CashEntry })
  @ApiNotFoundResponse({ description: 'Lançamento não encontrado.' })
  findOne(@Param('id') id: string) {
    return this.cashEntriesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza um lançamento do caixa' })
  @ApiParam({ name: 'id', description: 'ID do lançamento (UUID)', format: 'uuid' })
  @ApiOkResponse({ description: 'Lançamento atualizado com sucesso.', type: CashEntry })
  @ApiNotFoundResponse({ description: 'Lançamento não encontrado.' })
  update(
    @Param('id') id: string,
    @Body() updateCashEntryDto: UpdateCashEntryDto,
  ) {
    return this.cashEntriesService.update(id, updateCashEntryDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove um lançamento do caixa pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do lançamento (UUID)', format: 'uuid' })
  @ApiOkResponse({ description: 'Lançamento removido com sucesso.' })
  @ApiNotFoundResponse({ description: 'Lançamento não encontrado.' })
  remove(@Param('id') id: string) {
    return this.cashEntriesService.remove(id);
  }
}
