import { Currency } from '../enums';

export class Transaction {
  id: string;
  type: Currency;
  amount: number;
  timestamp: Date;
  refrence?: string;
}
