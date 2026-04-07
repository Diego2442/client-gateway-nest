import { Body, Controller, Delete, Get, Inject, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards, HttpException, HttpStatus } from '@nestjs/common';


import { NATS_SERVICE, ORDER_SERVICE } from 'src/config';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { CreateOrderDto, PaginationOrderDto, StatusDto } from './dto';
import { firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';

@Controller('orders')
export class OrdersController {
  constructor(@Inject(NATS_SERVICE/* ORDER_SERVICE */) private readonly /* orderClient */client : ClientProxy ) {}

  /* @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.client.send('createOrder', {...createOrderDto});
  } */
  @Post()
  async create(@Body() createOrderDto: CreateOrderDto) {
    try {
      return await firstValueFrom(
        this.client.send('createOrder', createOrderDto),
      );
    } catch (error) {
       const rpcError = error?.error || error;

      throw new HttpException(
        rpcError?.message || 'Error creando la orden',
        rpcError?.status || HttpStatus.BAD_REQUEST,
      );
      //también podemos usar
      //throw new RpcException(error);
    }
  }

 
  @Get()
  async findAll( @Query() paginationOrderDto: PaginationOrderDto ) {
    //return paginationOrderDto;
    try {
      const orders = await firstValueFrom(
        this.client.send('findAllOrders', paginationOrderDto)
      )
      return orders;
    } catch (error) {
      throw new RpcException(error)
    }
  }

  @Get('id/:id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    try {
      const order = await firstValueFrom(
        this.client.send('findOneOrder', {id})
      );
      return order;
    } catch (error) {
      throw new RpcException(error)
    }
  }

  @Get(':status')
  async findAllByStatus(
    @Param() statusDto: StatusDto,
    @Query() paginationDto: PaginationDto
  ) {
    try {

      return this.client.send('findAllOrders', {
        ...paginationDto,
        status: statusDto.status
      })
 
    } catch (error) {
      throw new RpcException(error)
    }
  }

  @Patch(':id')
  //@UseGuards() //Recordar el uso, mirar la documentación
  changeStatus(
    @Param('id', ParseUUIDPipe ) id: string, 
    @Body() statusDto: StatusDto
  ) {
    try {
      return this.client.send('changeOrderStatus', {id, status: statusDto.status})
    } catch (error) {
      throw new RpcException(error);
    }
  }


}
