import { Category } from "./models/Category";
import { Product } from "./models/Product";
import { User } from "./models/User";
import { Cart } from "./models/Cart";
import { UserRole } from "./enums/UserRole";

const electronics = new Category(1, "Eletrônicos");
const books = new Category(2, "Livros");

const notebook = new Product(1, "Notebook", 3500, electronics);
const mouse = new Product(2, "Mouse Gamer", 150, electronics);
const book = new Product(3, "TypeScript na Prática", 80, books);

const admin = new User(1, "tiago_admin", "admin@email.com", UserRole.ADMIN);
const customer = new User(2, "tiago_cliente", "cliente@email.com", UserRole.CUSTOMER);

console.log("Usuários:");
console.log(admin);
console.log(customer);

const cart = new Cart();

cart.addItem(notebook, 1);
cart.addItem(mouse, 2);
cart.addItem(book, 3);
cart.addItem(mouse, 1); // produto repetido, soma quantidade

console.log("\nItens no carrinho:");
console.log(cart.getItems());

console.log("\nTotal de itens:", cart.getTotalItems());
console.log("Preço final: R$", cart.getFinalPrice());