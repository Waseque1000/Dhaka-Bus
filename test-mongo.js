const { MongoClient } = require('mongodb');

async function test() {
  const uri = "mongodb+srv://dhakaBus:Xtk1hvBm4lo8e6tO@cluster0.k15v9sg.mongodb.net/?appName=Cluster0";
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db('dhakabus');
    const result = await db.collection("analytics").findOneAndUpdate(
      { _id: "pageviews" },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" }
    );
    console.log("RESULT TYPE:", typeof result);
    console.log("RESULT KEYS:", Object.keys(result || {}));
    console.log("RESULT VALUE:", result);
  } finally {
    await client.close();
  }
}
test().catch(console.error);
