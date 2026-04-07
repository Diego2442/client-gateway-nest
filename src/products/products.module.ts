import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ClientsModule, Transport } from '@nestjs/microservices'
import { envs, NATS_SERVICE, PRODUCT_SERVICE } from 'src/config';
import { NatsModule } from 'src/transports/nats.module';

@Module({
  controllers: [ProductsController],
  providers: [],
  imports: [
    NatsModule
   /*  ClientsModule.register([
      { 
        name: NATS_SERVICE, //PRODUCT_SERVICE, 
        transport: Transport.NATS,  //TCP,
        options: {
          servers: envs.natsServers,
          //host: envs.productMicroserviceHost,
          //port: envs.productMicroservicePort,
        }
      },
    ]), */
  ]
})
export class ProductsModule {}
