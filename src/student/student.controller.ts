import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { StudentService } from './student.service.js';

@Controller('student')
export class StudentController {
  constructor(private readonly StudentService: StudentService) {}

  @Get()
  getAll() {
    return this.StudentService.getAllStudents();
  }

  @Get(':id')
  getOneStudent(@Param('id') id: string) {
    return this.StudentService.getStudentById(Number(id));
  }

  @Post()
  create(@Body() body: { name: string; age: number }) {
    return this.StudentService.createStudents(body);
  }

  @Put(':id')
  updateData(
    @Param('id') id: string,
    @Body() body: { name: string; age: number },
  ) {
    return this.StudentService.updateStudent(Number(id), body);
  }

  @Patch(':id')
  patch(
    @Param('id') id: string,
    @Body() body: Partial<{ name: string; age: number }>,
  ) {
    return this.StudentService.patchStudent(Number(id), body);
  }

  @Delete(':id')
  deleteOne(@Param('id') id: string) {
    return this.StudentService.deleteStudent(Number(id));
  }
}
