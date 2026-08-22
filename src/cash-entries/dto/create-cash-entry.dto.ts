import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsUUID,
  IsNumber,
  IsPositive,
  IsEnum,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaymentMethod } from '../../orders/enums/payment-method.enum';

export class CreateCashEntryDto {
  @ApiProperty({
    description: 'Name of the client or payer',
    example: 'João da Silva',
  })
  @IsString()
  @IsNotEmpty({ message: 'O nome do cliente é obrigatório.' })
  clientName: string;

  @ApiPropertyOptional({
    description: 'Optional ID of registered customer',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID('4', { message: 'ID do cliente deve ser um UUID válido.' })
  @IsOptional()
  customerId?: string;

  @ApiProperty({
    description: 'Amount paid/received',
    example: 500.0,
  })
  @IsNumber({}, { message: 'O valor deve ser um número válido.' })
  @IsPositive({ message: 'O valor deve ser maior que zero.' })
  amount: number;

  @ApiProperty({
    description: 'Payment method',
    enum: PaymentMethod,
    example: PaymentMethod.CREDIT_CARD,
  })
  @IsEnum(PaymentMethod, { message: 'Forma de pagamento inválida.' })
  paymentMethod: PaymentMethod;

  @ApiPropertyOptional({
    description: 'Number of installments',
    example: 5,
    default: 1,
  })
  @IsInt({ message: 'O número de parcelas deve ser um inteiro.' })
  @Min(1, { message: 'As parcelas devem ser no mínimo 1.' })
  @IsOptional()
  installments?: number;

  @ApiProperty({
    description: 'Date of receipt (YYYY-MM-DD)',
    example: '2026-08-08',
  })
  @IsDateString({}, { message: 'Data inválida.' })
  entryDate: string;

  @ApiPropertyOptional({
    description: 'Optional notes or details',
    example: 'Compra de óculos à vista',
  })
  @IsString()
  @IsOptional()
  description?: string;
}
