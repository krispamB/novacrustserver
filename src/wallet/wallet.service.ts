import { Injectable, NotFoundException } from '@nestjs/common';
import { Transaction, Wallet } from './entities';
import { randomUUID } from 'crypto';
import { Currency } from './enums';

@Injectable()
export class WalletService {
  private wallets = new Map<string, Wallet>();
  private transactions = new Map<string, Transaction>();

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
      throw new NotFoundException(`Wallet does not exist.`);
    }
    return this.wallets.get(id);
  }
}
