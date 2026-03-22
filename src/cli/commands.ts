import { Command } from "commander";
import {
  listProducts,
  addProduct,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../services/product.service";

const program = new Command();

program.command("list").action(listProducts);

program
  .command("add <name> <price>")
  .action((name, price) => addProduct(name, Number(price)));

program
  .command("get <id>")
  .action((id) => getProduct(Number(id)));

program
  .command("update <id> <name> <price>")
  .action((id, name, price) =>
    updateProduct(Number(id), name, Number(price))
  );

program
  .command("delete <id>")
  .action((id) => deleteProduct(Number(id)));

export default program;