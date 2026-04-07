import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class ProductsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    try {
      return await this.prismaService.product.create({
        data: createProductDto,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(
            `A product with the name '${createProductDto.name}' already exists.`,
          );
        }
      }
    }
    throw new InternalServerErrorException('An error occurred while creating the product. Please try again later.');
  }

  findAll() {
    return this.prismaService.product.findMany();
  }

  async findOne(id: number) {
    const product = await this.prismaService.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.findOne(id);
    if (updateProductDto.name && updateProductDto.name !== product.name) {
      const existingProduct = await this.prismaService.product.findUnique({
        where: { name: updateProductDto.name },
      });
      if (existingProduct) {
        throw new ConflictException(
          `A product with the name '${updateProductDto.name}' already exists.`,
        );
      }

      return await this.prismaService.product.update({
        where: { id },
        data: updateProductDto,
      });
    }
    return await this.prismaService.product.update({
      where: { id },
      data: updateProductDto,
    });
  }

  async remove(id: number) {
    const deletedProduct = await this.findOne(id);
    await this.prismaService.product.delete({
      where: { id },
    });

    return {
      message: `Product with id ${id} has been deleted successfully`,
      deletedProduct,
    };
  }
}
