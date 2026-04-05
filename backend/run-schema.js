require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('./config/db.js');

async function runSchema() {
    try {
        console.log("Connecting to database:", process.env.DB_NAME);
        
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');
        
        // Split by semicolon and remove empty statements
        const statements = schemaSql.split(';').filter(stmt => stmt.trim() !== '');
        
        for (let i = 0; i < statements.length; i++) {
            const statement = statements[i].trim();
            if (statement && !statement.startsWith('--')) {
                console.log(`Executing statement ${i + 1}/${statements.length}...`);
                await db.promise().query(statement);
            }
        }
        
        console.log("✅ Schema instantiation completed successfully!");
        process.exit(0);
    } catch (err) {
        console.error("❌ Error executing schema:", err.message);
        process.exit(1);
    }
}

runSchema();
