import db from './db.js'
import Produkt from './produkt.js';

export async function serach (searchQuery) {
 const productRows = await db.query(/*SQL*/ `SELECT produkt_id, ean, produkter.navn, pris, kategorier.navn AS kategori
    FROM produkter
    JOIN kategorier
    on produkter.kategori_id = kategorier.id
 
    WHERE produkter.navn ILIKE '%${searchQuery}%'
    `);
}
export async function getAll(limit=10, offset=0, sortBy='navn', sortDir='ASC') {
  const productRows = await db.query(/*SQL*/ `SELECT produkt_id, ean, produkter.navn, pris, kategorier.navn AS kategori
    FROM produkter
    JOIN kategorier
    ON produkter.kategori_id = kategorier.id

    ORDER BY ${sortBy} ${sortDir}

    LIMIT ${limit}
    OFFSET ${offset}
    `);
  
  const products = productRows.rows.map( row => new Produkt(row));

  return products;
}

export async function getById(id) {
  const productData = await db.query("SELECT * FROM produkter WHERE produkt_id = $1", [id]);

  const product = new Produkt(productData.rows[0]);

  return product;
}
