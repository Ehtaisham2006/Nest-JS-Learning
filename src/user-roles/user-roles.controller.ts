import { Controller, Get, UseGuards } from '@nestjs/common';
import { RolesGuard } from '../guard/roles/roles.guard.js';
import { Role } from '../guard/roles/roles.enum.js';
import { roles } from '../guard/roles/roles.decorator.js';

@Controller('user-roles')
export class UserRolesController {
  @Get('admin')
  @UseGuards(RolesGuard)
  @roles(Role.Admin) // 
  getAdminData() {
    return { Message: 'only Admin can access' };
  }

  @Get('user-data')
  getUserData() {
    return { Message: 'anyone can access data' };
  }
}