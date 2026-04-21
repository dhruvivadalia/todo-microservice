const sql = require("mssql/msnodesqlv8"); // You MUST add /msnodesqlv8 here
require("dotenv").config();

const config = {
  connectionString: "Driver={SQL Server};Server=.\\SQLEXPRESS01;Database=personal;Trusted_Connection=Yes;",

};

const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log("✅ Connected successfully using Windows Credentials!");
    return pool;
  })
  .catch(err => {
    console.error("❌ Connection Error:", err.message);
  });

module.exports = { sql, poolPromise };
