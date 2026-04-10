import { AuthModule } from "@/modules/auth/auth.module";
import { UsersModule } from "@/modules/user/user.module";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PostgresDatabaseProviderModule } from "@/providers/database/postgres/provider.module";
import global_config from "@/config/global_config";
import { EventsModule } from "./modules/event/event.module";
import { BookedModule } from './modules/booked_events/booked.module'; 

@Module({
  imports: [
    UsersModule,
    EventsModule,
    BookedModule,
    AuthModule,
    PostgresDatabaseProviderModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  
    ConfigModule.forRoot({
      isGlobal: true,
      load: [global_config],
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
