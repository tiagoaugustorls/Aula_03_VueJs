import { IProduct } from "../interface/Product";
import { ICategory } from "../interface/Category";

export class Product implements IProduct {
  constructor(
    public id: number,
    public name: string,
    public price: number,
    public category: ICategory
  ) {}
}