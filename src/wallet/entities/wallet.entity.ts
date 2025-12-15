import { Currency } from '../enums';
import { Transaction } from './transaction.entity';

export class Wallet {
  id: string;
  currency: Currency;
  balance: number;
  transactions: Transaction[];
}
