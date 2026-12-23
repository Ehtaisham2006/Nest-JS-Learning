import { Body, Controller, Get, Post } from '@nestjs/common';
import { CustomerService } from './customer.service.js';
import { createCustomerDto } from './dto/create-custome-dto.js';

@Controller('customer')
export class CustomerController {
    constructor(private readonly customerService  : CustomerService){}

    @Get()
    getAllCustomers(){
        this.customerService.getAllCustomers
    }

    @Post()
     addCustomers(@Body() createCustomerDto : createCustomerDto){
        return this.customerService.addCustomer(createCustomerDto);
     }
}
