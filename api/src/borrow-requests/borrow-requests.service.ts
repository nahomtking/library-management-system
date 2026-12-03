
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import {
  calculateFine,
  FINE_RATE_PER_DAY,
} from './fine-calculator.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const books = await this.prisma.book.findMany({
      where: { id: { in: dto.bookIds } },
      select: { id: true },
    });

    if (books.length !== new Set(dto.bookIds).size) {
      throw new BadRequestException(
        'One or more selected books do not exist',
      );
    }

    return this.prisma.$transaction(
      dto.bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: { userId, bookId },
          include: { book: true },
        }),
      ),
    );
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        book: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: number, dto: UpdateBorrowRequestDto) {
    const existing = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Borrow request not found');
    }

    const dueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : existing.dueDate;

    const returning = dto.status === BorrowStatus.RETURNED;
    const returnDate = returning ? new Date() : existing.returnDate;

    let fineAmount = existing.fineAmount;

    if (returning) {
      const calculatedFine = dueDate
        ? calculateFine(dueDate, returnDate!, FINE_RATE_PER_DAY)
        : 0;

      fineAmount = new Prisma.Decimal(calculatedFine);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(dto.dueDate ? { dueDate } : {}),
        ...(returning ? { returnDate, fineAmount } : {}),
      },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        book: true,
      },
    });
  }
}
