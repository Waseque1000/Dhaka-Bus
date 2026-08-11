"use server"

import clientPromise from '@/lib/mongodb'

const extractStops = (info) => {
  const routeMatch = info.match(/Route:(.*?)(?:Type:|Time:|$)/s)
  if (routeMatch) {
    return routeMatch[1]
      .split("⇄")
      .map(stop => stop.trim())
      .filter(stop => stop.length > 0)
  }
  return []
}

export async function getAllStops() {
  try {
    const client = await clientPromise
    const db = client.db("dhakabus")
    const routes = await db.collection("routes").find({}).toArray()
    
    const locations = new Set()
    routes.forEach(route => {
      const stops = extractStops(route.Information || "")
      stops.forEach(stop => locations.add(stop))
    })
    
    return Array.from(locations).sort()
  } catch (err) {
    console.error("Error fetching stops:", err)
    return []
  }
}

export async function searchBusRoutes(from, to) {
  try {
    const client = await clientPromise
    const db = client.db("dhakabus")
    
    // We only query if we have both values
    if (!from || !to) return []
    
    const query = {
      $and: [
        { Information: { $regex: from, $options: "i" } },
        { Information: { $regex: to, $options: "i" } }
      ]
    }
    
    const results = await db.collection("routes").find(query).toArray()
    
    // Convert MongoDB _id to string before sending to client
    return results.map(route => ({
      _id: route._id.toString(),
      Bus: route.Bus,
      Information: route.Information
    }))
  } catch (err) {
    console.error("Error searching routes:", err)
    return []
  }
}
