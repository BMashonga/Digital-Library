import { Controller, Get, Param } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getAllBooks() {
    return this.booksService.getAllBooks();
  }

  @Get('author/:author')
  getBooksByAuthor(@Param('author') author) {
    return this.booksService.getBooksByAuthor(author);
  }

  @Get(':id')
  getBookById(@Param('id') id) {
    return this.booksService.getBookById(Number(id));
  }
}