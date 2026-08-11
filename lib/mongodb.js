import { MongoClient } from 'mongodb'

const uri = "mongodb+srv://dhakaBus:Xtk1hvBm4lo8e6tO@cluster0.k15v9sg.mongodb.net/?appName=Cluster0"

let client
let clientPromise

if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri)
    global._mongoClientPromise = client.connect()
  }
  clientPromise = global._mongoClientPromise
} else {
  client = new MongoClient(uri)
  clientPromise = client.connect()
}

export default clientPromise
