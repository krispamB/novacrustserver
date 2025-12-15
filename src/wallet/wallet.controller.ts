import {
  Body,
  Controller,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import { WalletService } from './wallet.service';
import { FundWalletDto, TransferFundsDto } from './dto';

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
    const wallet = this.walletService.getWalletById(id);
    if (!wallet) throw new NotFoundException('Wallet not found');
    return {
      status: HttpStatus.OK,
      message: `Successfuly fetched wallet`,
      data: wallet,
    };
  }

  @Post(':id/fund')
  fundWallet(@Param('id') id: string, @Body() dto: FundWalletDto) {
    return {
      status: HttpStatus.OK,
      message: `Wallet fund successful.`,
      data: this.walletService.fundWallet(id, dto),
    };
  }

  @Post('transfer')
  transferFunds(@Body() dto: TransferFundsDto) {
    return {
      status: HttpStatus.OK,
      message: `Wallet transfer successful.`,
      data: this.walletService.transferFunds(dto),
    };
  }
}
