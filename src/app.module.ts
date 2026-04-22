import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { join } from 'path';
import { ComicsModule } from './modules/comics/comics.module';
import { DatabaseModule } from './shared/database/database.module';

@Module({
  imports: [
    // 1. Configuração do Driver (Obrigatório)
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      playground: true, // Habilita a interface do Apollo no navegador
    }),

    // 2. Conexão com Mongo
    MongooseModule.forRoot('mongodb://admin:admin@localhost:27017/comixdb?authSource=admin'),

    DatabaseModule,
    ComicsModule,
  ],
})
export class AppModule {}