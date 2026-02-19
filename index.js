


const { connectDB, pool } = require("./db");
const crawlWebsite = require("./crawler");
const { createTable } = require("./product");

async function startApp() {
  try {
    await connectDB();

    
    await createTable();  

    await crawlWebsite();

    console.log("Process Completed Successfully");
  } catch (error) {
    console.error("Error in Application:", error.message);
  } finally {
    await pool.end();
    process.exit();
  }
}

startApp();

