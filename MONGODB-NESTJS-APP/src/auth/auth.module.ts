import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './user.schema.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports : [
     MongooseModule.forFeature([{name : User.name , schema : UserSchema}]),
     JwtModule.registerAsync({         // integration k liye .env file k connetion established krna 
      imports : [ConfigModule],
      inject : [ConfigService],
      useFactory : (config : ConfigService)=>({
       secret : config.get<string>('MY_JWT_SECRET'),
       signOptions : {expiresIn : '1h'}
      })
     })
  ],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
