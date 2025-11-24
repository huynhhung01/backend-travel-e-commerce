import { forwardRef, Module } from '@nestjs/common';
import { TransactionsCoinsService } from './transactions-coins.service';
import { TransactionsCoinsController } from './transactions-coins.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransactionsCoinEntity } from './entities/transactions-coin.entity';
import { AccountsModule } from '../accounts/accounts.module';
import { BookingsModule } from '../bookings/bookings.module';


@Module({
  imports: [
    TypeOrmModule.forFeature([TransactionsCoinEntity]),
    AccountsModule,
    // BookingsModule,
    // forwardRef(() => BookingsModule),
  ],
  controllers: [TransactionsCoinsController],
  providers: [TransactionsCoinsService],
  exports: [TransactionsCoinsService],
})
export class TransactionsCoinsModule { }
