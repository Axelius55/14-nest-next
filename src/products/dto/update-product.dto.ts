import { Product } from "../../generated/prisma/client";
import { CreateProductDto } from "./create-product.dto";

export type UpdateProductDto = Partial<CreateProductDto>;