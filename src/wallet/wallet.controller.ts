import { Controller, Get, HttpStatus, Param, Post } from '@nestjs/common';
import { WalletService } from './wallet.service';

@Controller('wallet')
export class WalletController {
  constructor(private walletService: WalletService) {}

  @Post()
  createWallet() {
    return {
      status: HttpStatus.CREATED,
      message: `Wallet created successfully`,
      data: this.walletService.createWallet(),
    };
  }

  @Get(':id')
  getWalletById(@Param('id') id: string) {
    return {
      status: HttpStatus.OK,
      message: `Successfuly fetched wallet`,
      data: this.walletService.getWalletById(id),
    };
  }
}
