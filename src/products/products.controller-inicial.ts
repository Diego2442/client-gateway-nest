import { BadRequestException, Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly productsClient: ClientProxy,
  ) {}

  @Post()
  createProduct( @Body() createProductDto: CreateProductDto) {
    return this.productsClient.send({ cmd: 'create-product' }, createProductDto);
  }

  @Get()
  findAllProducts(@Query() paginationDto: PaginationDto) {
    return this.productsClient.send({ cmd: 'get-products' }, paginationDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {

    //una forma de manejar los filters de las exceptions
    return this.productsClient.send({ cmd: 'get-product' }, {id})
      .pipe(
        catchError(error => {throw new RpcException(error)})
      )

      //una forma de hacerlo más legible de manejar los filter de los exceptions
    /* try {
      //usa la petición como un observable
      const product = await firstValueFrom(
        this.productsClient.send({ cmd: 'get-product' }, {id})
      );

      return product;

    } catch (error) {
      throw new RpcException(error);
    } */
  }

  @Patch(':id')
  updateProduct(@Param('id', ParseIntPipe) id: number, @Body() updateProductDto: UpdateProductDto) {
    return this.productsClient.send({ cmd: 'update-product' }, {id, ...updateProductDto})
      .pipe(
        catchError(error => {throw new RpcException(error)})
      )
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    return this.productsClient.send({ cmd: 'delete-product' }, {id})
      .pipe(
        catchError(error => {throw new RpcException(error)})
      )
  }
}
