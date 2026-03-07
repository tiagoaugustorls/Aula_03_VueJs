import { ICategory } from "../interface/Category";

export class Category implements ICategory {
  constructor(
    public id: number,
    public name: string
  ) {}
}