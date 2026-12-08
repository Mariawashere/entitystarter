import * as repository from './produkt.repository.js';

export async function getAllProducts(req, res) {
  const query = req.query;

  if (query.search){
    return await searchProducts(req, res);
  }
  
  const limit = query.limit;
  const offset = query.offset;
  const sortBy = query.sortBy;
  const sortDir = query.sortDir;

  const products = await repository.getAll(limit, offset, sortBy, sortDir);
 

  res.json(products);
}


export async function getSingleProduct(req, res) {
  const id = req.params.id;
  const product = await repository.getById(id);

  if (product) {
    return res.status(200).json(product);
  }

  throw new HTTPError(404, "Product not found");
}