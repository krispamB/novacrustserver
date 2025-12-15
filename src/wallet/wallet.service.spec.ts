import { Test, TestingModule } from '@nestjs/testing';
import { WalletService } from './wallet.service';
import { Currency, TransactionType } from './enums';
import { FundWalletDto, TransferFundsDto } from './dto';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('WalletService', () => {
  let service: WalletService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WalletService],
    }).compile();

    service = module.get<WalletService>(WalletService);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should create a wallet with zero balance', () => {
    const wallet = service.createWallet();

    expect(wallet).toHaveProperty('id');
    expect(wallet.currency).toBe(Currency.NGN);
    expect(wallet.balance).toBe(0);
    expect(wallet.transactions).toHaveLength(0);
  });

  it('should fund a wallet and fund a transaction', () => {
    const wallet = service.createWallet();
    const dto: FundWalletDto = { amount: 30_000 };

    const result = service.fundWallet(wallet.id, dto);

    expect(result?.balance).toBe(30_000);

    const updateWallet = service.getWalletById(wallet.id)!;
    expect(updateWallet.transactions).toHaveLength(1);
    expect(updateWallet.transactions[0].type).toBe(TransactionType.FUND);
    expect(updateWallet.transactions[0].amount).toBe(30_000);
  });

  it('should throw if wallet does not exist when funding', () => {
    const dto: FundWalletDto = { amount: 30_000 };
    expect(() => service.fundWallet('invalid_id', dto)).toThrow(
      NotFoundException,
    );
  });

  it('should transfer funds between wallets and record transactions', () => {
    const senderWallet = service.createWallet();
    const receiverWallet = service.createWallet();

    service.fundWallet(senderWallet.id, { amount: 50_000 });

    const dto: TransferFundsDto = {
      fromWalletId: senderWallet.id,
      toWalletId: receiverWallet.id,
      amount: 20_000,
    };

    const result = service.transferFunds(dto);

    expect(result.data.fromWalletBalance).toBe(30_000);
    expect(result.data.toWalletBalance).toBe(20_000);

    const updatedSender = service.getWalletById(senderWallet.id)!;
    const updatedReceiver = service.getWalletById(receiverWallet.id)!;
    expect(updatedSender.transactions.at(-1)?.type).toBe(
      TransactionType.TRANSFER_OUT,
    );
    expect(updatedReceiver.transactions.at(-1)?.type).toBe(
      TransactionType.TRANSFER_IN,
    );
  });

  it('should throw when transferring  more than available balance', () => {
    const senderWallet = service.createWallet();
    const receiverWallet = service.createWallet();

    service.fundWallet(senderWallet.id, { amount: 50_000 });
    const dto: TransferFundsDto = {
      fromWalletId: senderWallet.id,
      toWalletId: receiverWallet.id,
      amount: 100_000,
    };
    expect(() => service.transferFunds(dto)).toThrow(BadRequestException);
  });

  it('should not allow transfer to the same wallet', () => {
    const wallet = service.createWallet();
    service.fundWallet(wallet.id, { amount: 50_000 });

    const dto: TransferFundsDto = {
      fromWalletId: wallet.id,
      toWalletId: wallet.id,
      amount: 20_000,
    };

    expect(() => service.transferFunds(dto)).toThrow(BadRequestException);
  });
});
