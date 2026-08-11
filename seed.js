const { MongoClient } = require('mongodb');
const fs = require('fs');

const fileContent = fs.readFileSync('./lib/bus-data.js', 'utf-8');
const script = fileContent.replace('export const busRoutes', 'const busRoutes') + ';\nmodule.exports = busRoutes;';
fs.writeFileSync('./temp-bus-data.js', script);

const busRoutes = require('./temp-bus-data.js');

const uri = "mongodb+srv://dhakaBus:Xtk1hvBm4lo8e6tO@cluster0.k15v9sg.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");

    const db = client.db("dhakabus");
    const routesCollection = db.collection("routes");

    console.log("Clearing existing routes...");
    await routesCollection.deleteMany({});

    console.log(`Inserting ${busRoutes.length} routes...`);
    const result = await routesCollection.insertMany(busRoutes);
    console.log(`${result.insertedCount} routes inserted successfully!`);
  } catch (err) {
    console.error("Error seeding database:", err);
  } finally {
    await client.close();
    fs.unlinkSync('./temp-bus-data.js');
    console.log("Database connection closed.");
  }
}

run();
