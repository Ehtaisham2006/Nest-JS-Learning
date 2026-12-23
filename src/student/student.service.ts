import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private students = [
    {
      id: 1, // index = 0
      name: 'Ali',
      age: 22,
    },
    {
      id: 2, // index = 1
      name: 'Mehtab',
      age: 23,
    },
    {
      id: 3, // index = 2
      name: 'Mubashir',
      age: 32,
    },
  ];

  getAllStudents() {
    return this.students;
  }

  getStudentById(id: number) {
    const student = this.students.find((st) => st.id === id);
    if (!student) throw new NotFoundException('Student Not Found');
    return student;
  }

  // POST
  createStudents(data: { name: string; age: number }) {
    const newStudent = {
      id: Date.now(),
      ...data,
    };
    this.students.push(newStudent);
    return newStudent;
  }

  // PUT
  updateStudent(id: number, data: { name: string; age: number }) {
    const index = this.students.findIndex((std) => std.id === id);
    if (index === -1) throw new NotFoundException();
    this.students[index] = { id, ...data };
    return this.students[index];
  }

  // PATCH
  patchStudent(
    id: number,
    data: Partial<{
      name: string;
      age: number;
    }>,
  ) {
    const student = this.getStudentById(id);
    Object.assign(student, data);
    return student;
  }


  // DELETE 
  deleteStudent(id:number){
    const index = this.students.findIndex((std) => std.id === id);
    if (index === -1) throw new NotFoundException();
    const deleteStudent = this.students.splice(index,1);
    return {msg : "Student completely deleted" , student : deleteStudent[0]};
  }
}
