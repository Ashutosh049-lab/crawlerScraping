const { pool } = require("./db");

async function createTable() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
         title TEXT UNIQUE,   
        price VARCHAR(20) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Products table ready");
  } catch (err) {
    console.error("Table creation error:", err.message);
  }
}

async function insertProduct(title, price) {
  try {
    await pool.query(
      `
      INSERT INTO products (title, price)
      VALUES ($1, $2)
      ON CONFLICT (title)
      DO UPDATE SET price = EXCLUDED.price
      `,
      [title, price]
    );
  } catch (err) {
    console.error("Insert error:", err.message);
  }
}

async function getAllProducts() {
  const result = await pool.query("SELECT * FROM products");
  return result.rows;
}

module.exports = {
  createTable,
  insertProduct,
  getAllProducts
};
