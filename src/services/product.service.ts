import { Product } from "../models/product.model";

export const listProducts = async () => {
  const products = await Product.findAll();
  console.table(products.map((p) => p.toJSON()));
};

export const addProduct = async (name: string, price: number) => {
  const product = await Product.create({ name, price });
  console.log("Created:", product.toJSON());
};

export const getProduct = async (id: number) => {
  const product = await Product.findByPk(id);
  console.log(product ? product.toJSON() : "Not found");
};

export const updateProduct = async (
  id: number,
  name: string,
  price: number
) => {
  const product = await Product.findByPk(id);
  if (!product) return console.log("Not found");

  await product.update({ name, price });
  console.log("Updated:", product.toJSON());
};

export const deleteProduct = async (id: number) => {
  const product = await Product.findByPk(id);
  if (!product) return console.log("Not found");

  await product.destroy();
  console.log("Deleted");
};