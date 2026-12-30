import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { EmployeeService } from './employee.service.js';
import { Employee } from './employees.entity.js';
import strict from 'assert/strict';
import { SupabaseAuthGuard } from '../auth/supabase-auth/supabase-auth.guard.js';

@Controller('employee')
export class EmployeeController {
  constructor(private readonly employeeServices: EmployeeService) {}

  @Post()
  async createEmployee(@Body() body: Partial<Employee>): Promise<Employee> {
    return this.employeeServices.create(body);
  }
  @UseGuards(SupabaseAuthGuard)
  @Get()
  async findAll(): Promise<Employee[]> {
    return this.employeeServices.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Employee> {
    return this.employeeServices.findOne(id);
  }

  @Put(':id')
  async updatedEmployee(
    @Param('id') id: number,
    @Body() body: Partial<Employee>,
  ): Promise<Employee> {
    return this.employeeServices.update(id, body);
  }

   @Delete(':id')
   async deleteEmployee(@Param('id') id : number) : Promise<{message : string}>{
   return this.employeeServices.delete(id);
  }
   }

