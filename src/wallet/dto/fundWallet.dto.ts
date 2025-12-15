import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class FundWalletDto {
  @IsNumber()
  @IsPositive()
  amount: number;

  @IsNotEmpty()
  @IsString()
  idempotencyKey: string;
}
