import {
  BadRequestException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Transaction, Wallet } from './entities';
import { randomUUID } from 'crypto';
import { Currency, TransactionType } from './enums';
import { FundWalletDto, TransferFundsDto, TransferFundsResponse } from './dto';

@Injectable()
export class WalletService {
  private wallets = new Map<string, Wallet>();
  private idempotencyStore = new Map<string, any>();

  createWallet(): Wallet {
    const wallet: Wallet = {
      id: randomUUID(),
      currency: Currency.NGN,
      balance: 0,
      transactions: [],
    };

    this.wallets.set(wallet.id, wallet);

    return wallet;
  }

  getWalletById(id: string): Wallet | undefined {
    if (!this.wallets.has(id)) {
      return undefined;
    }
    return this.wallets.get(id);
  }

  fundWallet(id: string, dto: FundWalletDto): Partial<Wallet> | undefined {
    const key = dto.idempotencyKey;
    if (this.idempotencyStore.has(key))
      return this.idempotencyStore.get(key) as Partial<Wallet>;
    const wallet = this.getWalletById(id);
    if (!wallet) throw new NotFoundException('Wallet not found');

    wallet.balance += dto.amount;
    const transaction: Transaction = {
      id: randomUUID(),
      type: TransactionType.FUND,
      amount: dto.amount,
      timestamp: new Date(),
    };
    wallet.transactions.push(transaction);
    this.wallets.set(id, wallet);
    const response = {
      id: wallet.id,
      currency: wallet.currency,
      balance: wallet.balance,
    };
    this.idempotencyStore.set(key, response);
    return response;
  }

  transferFunds(dto: TransferFundsDto): TransferFundsResponse {
    const key = dto.idempotencyKey;
    if (this.idempotencyStore.has(key))
      return this.idempotencyStore.get(key) as TransferFundsResponse;
    const fromWallet = this.getWalletById(dto.fromWalletId);
    const toWallet = this.getWalletById(dto.toWalletId);

    if (!fromWallet || !toWallet)
      throw new NotFoundException('Invalid to/from wallet ID');

    if (dto.fromWalletId === dto.toWalletId) {
      throw new BadRequestException('Cannot transfer to the same wallet');
    }

    if (dto.amount > fromWallet.balance)
      throw new BadRequestException('Insufficient Balance');

    // In a real system, this would be wrapped in a database transaction
    fromWallet.balance -= dto.amount;
    toWallet.balance += dto.amount;
    fromWallet.transactions.push({
      id: randomUUID(),
      type: TransactionType.TRANSFER_OUT,
      amount: dto.amount,
      timestamp: new Date(),
    });
    toWallet.transactions.push({
      id: randomUUID(),
      type: TransactionType.TRANSFER_IN,
      amount: dto.amount,
      timestamp: new Date(),
    });
    const response = {
      fromWalletBalance: fromWallet.balance,
      toWalletBalance: toWallet.balance,
    };
    this.idempotencyStore.set(key, response);
    return response;
  }
}
