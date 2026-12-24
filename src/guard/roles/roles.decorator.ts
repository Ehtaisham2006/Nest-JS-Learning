import { SetMetadata } from "@nestjs/common"; // inject values in custom docarators

export const ROLES_KEY = 'roles';

export const roles = (...roles : string[])=> SetMetadata(ROLES_KEY,roles)