import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Student } from './student.schema.js';
import { StudentSchema } from './student.schema.js';
import { StudentService } from './student.service.js';
import { StudentController } from './student.controller.js';
@Module({
  imports: [
    MongooseModule.forFeature([{ name: Student.name, schema: StudentSchema}]), //to Create schema at mongoDB
  ],
  providers: [StudentService],
  controllers: [StudentController],
})
export class StudentsModule {}
