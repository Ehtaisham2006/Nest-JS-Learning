import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './employees.entity.js';
import { Repository } from 'typeorm';
import { NumericType } from 'typeorm/driver/mongodb/typings.js';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
  ) {}

  async create(employeeData: Partial<Employee>): Promise<Employee> {
    const employee = this.employeeRepository.create(employeeData);
    return this.employeeRepository.save(employee);
  }

  async findAll(): Promise<Employee[]> {
    return this.employeeRepository.find();
  }

  async findOne(id: number): Promise<Employee> {
    const employee = await this.employeeRepository.findOneBy({ id });
    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return employee;
  }

  async update(id: number, updatedData: Partial<Employee>): Promise<Employee> {
    const employee = await this.employeeRepository.findOneBy({ id });
    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    const updated = Object.assign(employee, updatedData);
    return this.employeeRepository.save(updated);
  }

  async delete(id: number): Promise<{ message: string }> {
    const removed = await this.employeeRepository.delete(id);

    if (removed.affected === 0) {
      throw new NotFoundException(
        `Employee with ${id} not found in the database`,
      );
    }
    return {
      message: `Employee with ${id} has been deleted from the database succesffully!`,
    };
  }
}
