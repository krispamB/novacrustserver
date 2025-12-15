import { IsNumber, IsPositive, IsUUID } from 'class-validator';

export class TransferFundsDto {
  @IsUUID()
  fromWalletId: string;

  @IsUUID()
  toWalletId: string;

  @IsNumber()
  @IsPositive()
  amount: number;
}
