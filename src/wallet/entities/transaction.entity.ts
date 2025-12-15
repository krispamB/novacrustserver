import { TransactionType } from '../enums';

export class Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  timestamp: Date;
  refrence?: string;
}
