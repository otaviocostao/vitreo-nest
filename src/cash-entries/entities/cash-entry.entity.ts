import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Customer } from '../../customers/entities/customer.entity';
import { PaymentMethod } from '../../orders/enums/payment-method.enum';

@Entity('cash_entries')
export class CashEntry {
  @ApiProperty({
    description: 'The unique identifier (UUID) of the cash entry',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'Customer name or payer identifier',
    example: 'Maria Oliveira',
  })
  @Column({ name: 'client_name', nullable: false })
  clientName: string;

  @ApiPropertyOptional({
    description: 'Associated customer UUID if registered',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @Column({ name: 'customer_id', type: 'uuid', nullable: true })
  customerId?: string;

  @ManyToOne(() => Customer, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'customer_id' })
  customer?: Customer;

  @ApiProperty({
    description: 'Amount received in BRL',
    example: 200.0,
  })
  @Column('decimal', {
    name: 'amount',
    precision: 10,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  amount: number;

  @ApiProperty({
    description: 'Payment method used',
    enum: PaymentMethod,
    example: PaymentMethod.CASH,
  })
  @Column('varchar', { name: 'payment_method', nullable: false })
  paymentMethod: PaymentMethod;

  @ApiProperty({
    description: 'Number of installments',
    example: 1,
    default: 1,
  })
  @Column('integer', { name: 'installments', default: 1 })
  installments: number;

  @ApiProperty({
    description: 'Date of cash entry (YYYY-MM-DD)',
    example: '2026-08-08',
  })
  @Column({ name: 'entry_date', type: 'date', nullable: false })
  entryDate: string;

  @ApiPropertyOptional({
    description: 'Description or notes for the cash entry',
    example: 'Pagamento de parcela da promissória',
  })
  @Column('text', { name: 'description', nullable: true })
  description?: string;

  @ApiProperty({ description: 'Timestamp when entry was created' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Timestamp when entry was updated' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
