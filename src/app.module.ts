import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { join } from 'path';
import { ComicsModule } from './modules/comics/comics.module';
import { DatabaseModule } from './shared/database/database.module';
import { CollectionsModule } from './modules/collections/collections.module';
import { AiModule } from './modules/ai/ai.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      playground: true,
    }),

    MongooseModule.forRoot('mongodb://admin:admin@localhost:27017/comixdb?authSource=admin'),

    DatabaseModule,
    ComicsModule,
    CollectionsModule,
    AiModule,
  ],
})
export class AppModule {}