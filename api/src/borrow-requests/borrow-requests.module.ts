import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { BorrowRequestsController } from './borrow-requests.controller.js';
import { BorrowRequestsService } from './borrow-requests.service.js';

@Module({
  imports: [AuthModule],
  controllers: [BorrowRequestsController],
  providers: [BorrowRequestsService, RolesGuard],
})
export class BorrowRequestsModule {}