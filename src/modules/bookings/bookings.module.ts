import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingEntity } from './entities/booking.entity';
import { ToursModule } from '../tours/tours.module';
import { UserModule } from '../user/user.module';
import { StartEndDatesModule } from '../start_end_dates/start_end_dates.module';
import { CheckoutsModule } from '../checkouts/checkouts.module';
import { CheckoutEntity } from '../checkouts/entities/checkout.entity';
import { TransactionsCoinsModule } from '../transactions-coins/transactions-coins.module';
import { AccountsModule } from '../accounts/accounts.module';
import { MailModule } from '../mail/mail.module';
import { FireBaseModule } from '../fire-base/fire-base.module';
import { StartEndDateEntity } from '../start_end_dates/entities/start_end_date.entity';
// import { TransactionsModule } from '../transactions/transactions.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([BookingEntity, StartEndDateEntity]),
    ToursModule,
    UserModule,
    StartEndDatesModule,
    TransactionsCoinsModule,
    AccountsModule,
    MailModule,
    FireBaseModule
  ],
  controllers: [BookingsController],
  providers: [BookingsService],
  exports: [BookingsService],
})
export class BookingsModule { }
