import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BrazilianState } from '../../common/enums/brazilian-state.enum';

@Entity('customers')
export class Customer {
  @ApiProperty({ description: 'The unique identifier (UUID) of the customer', example: '123e4567-e89b-12d3-a456-426614174000' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'First name of the customer', example: 'John' })
  @Column({ name: 'first_name', nullable: false })
  firstName: string;

  @ApiProperty({ description: 'Last name of the customer', example: 'Doe' })
  @Column({ name: 'last_name', nullable: false })
  lastName: string;

  @ApiProperty({ description: 'Email address of the customer', example: 'john.doe@example.com' })
  @Column({ nullable: true })
  email: string;

  @ApiProperty({ description: 'Primary phone number of the customer', example: '11999999999' })
  @Column({ length: 20, nullable: true })
  phone: string;

  @ApiProperty({ description: 'Secondary/alternative phone number of the customer', example: '11988888888' })
  @Column({ nullable: true })
  secondaryPhone: string;

  @ApiPropertyOptional({ description: 'Street name', example: 'Av. Paulista' })
  @Column({ nullable: true })
  street?: string;

  @ApiPropertyOptional({ description: 'Street number', example: '1000' })
  @Column({ nullable: true })
  number?: string;

  @ApiPropertyOptional({ description: 'Neighborhood', example: 'Bela Vista' })
  @Column({ nullable: true })
  neighborhood?: string;

  @ApiPropertyOptional({ description: 'Address complement', example: 'Apt 101' })
  @Column({ nullable: true })
  complement?: string;

  @ApiPropertyOptional({ description: 'City name', example: 'São Paulo' })
  @Column({ nullable: true })
  city?: string;

  @ApiPropertyOptional({ description: 'State abbreviation (UF)', enum: BrazilianState, example: BrazilianState.SP, default: BrazilianState.BA })
  @Column({ type: 'enum', enum: BrazilianState, default: BrazilianState.BA, nullable: true })
  state?: BrazilianState;

  @ApiPropertyOptional({ description: 'ZIP/Postal code', example: '01310-100' })
  @Column({ name: 'zip_code', length: 10, nullable: true })
  zipCode?: string;

  @ApiProperty({ description: 'Birth date of the customer', example: '1990-01-01', type: String, format: 'date' })
  @Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate!: Date;

  @ApiProperty({ description: 'CPF (Brazilian tax ID) - 11 digits', example: '12345678901' })
  @Column({ unique: true, length: 11, nullable: true })
  cpf!: string;

  @ApiPropertyOptional({ description: 'RG (Brazilian identity card)', example: '123456789' })
  @Column({ length: 20, nullable: true })
  rg?: string;

  @ApiProperty({ description: 'Gender of the customer', example: 'Male' })
  @Column({ nullable: true })
  gender: string;

  @ApiProperty({ description: 'Naturality (place of birth)', example: 'São Paulo - SP' })
  @Column({ nullable: true })
  naturality: string;

  @ApiProperty({ description: 'Observations or notes about the customer', example: 'Preferred contact time: afternoon.' })
  @Column({ nullable: true })
  observations: string;

  @ApiProperty({ description: 'Indicates if the customer is active', default: true })
  @Column({ name: 'is_active', default: true, nullable: false })
  isActive: boolean;
}
