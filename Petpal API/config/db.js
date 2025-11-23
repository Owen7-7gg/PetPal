const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "gateway01.ap-southeast-1.prod.aws.tidbcloud.com",
    port: 4000,
    user: "ca1gvTU3PipGGEm.root",
    password: "NTedOz5Yqjml4LJv",
    database: "172_Dbeaver",
    ssl: {
        rejectUnauthorized: true
    }
});

db.connect((err) => {
    if (err) throw err;
    console.log("TiDB Connected!");
});

module.exports = db;
