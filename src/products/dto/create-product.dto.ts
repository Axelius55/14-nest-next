import { Product } from "../../generated/prisma/client";
//export class CreateProductDto {}


export type CreateProductDto = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>