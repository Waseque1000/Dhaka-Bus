"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Bus, Clock, MapPin, ArrowRight } from "lucide-react"

export function BusSearch({ busData }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [fromLocation, setFromLocation] = useState("")
  const [toLocation, setToLocation] = useState("")

  const parseRouteInfo = (info) => {
    const routeMatch = info.match(/Route: (.+?)(?=Type:|$)/)
    const typeMatch = info.match(/Type: (.+?)(?=Time:|$)/)
    const timeMatch = info.match(/Time: (.+?)$/)

    return {
      route: routeMatch ? routeMatch[1].trim() : "",
      type: typeMatch ? typeMatch[1].trim() : "",
      time: timeMatch ? timeMatch[1].trim() : "",
    }
  }

  const filteredBuses = busData.filter((bus) => {
    const searchLower = searchQuery.toLowerCase()
    const busName = bus.Bus.toLowerCase()
    const busInfo = bus.Information.toLowerCase()

    return busName.includes(searchLower) || busInfo.includes(searchLower)
  })

  const fromToBuses = busData.filter((bus) => {
    if (!fromLocation && !toLocation) return true

    const { route } = parseRouteInfo(bus.Information)
    console.log("[v0] Bus:", bus.Bus)
    console.log("[v0] Route extracted:", route)

    const stops = route.split("⇄").map((stop) => stop.trim().toLowerCase())
    console.log("[v0] Stops array:", stops)

    const fromLower = fromLocation.toLowerCase()
    const toLower = toLocation.toLowerCase()

    const fromIndex = stops.findIndex((stop) => stop.includes(fromLower))
    const toIndex = stops.findIndex((stop) => stop.includes(toLower))

    console.log("[v0] From location:", fromLower, "Index:", fromIndex)
    console.log("[v0] To location:", toLower, "Index:", toIndex)

    // Both locations must exist and from must come before to
    if (fromLocation && toLocation) {
      const result = fromIndex !== -1 && toIndex !== -1 && fromIndex < toIndex
      console.log("[v0] Filter result:", result)
      return result
    }

    // If only from is specified
    if (fromLocation) {
      return fromIndex !== -1
    }

    // If only to is specified
    if (toLocation) {
      return toIndex !== -1
    }

    return true
  })

  const BusCard = ({ bus, index }) => {
    const { route, type, time } = parseRouteInfo(bus.Information)
    const stops = route.split("⇄").map((stop) => stop.trim())

    return (
      <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg mt-1">
                <Bus className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-xl mb-1">{bus.Bus}</CardTitle>
                <CardDescription className="flex items-center gap-2 text-base">
                  <Clock className="h-4 w-4" />
                  {time}
                </CardDescription>
              </div>
            </div>
            <Badge variant="secondary" className="text-sm px-3 py-1">
              {type}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <MapPin className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-medium mb-2 text-foreground">Route Stops:</p>
                <div className="flex flex-wrap gap-2">
                  {stops.map((stop, idx) => (
                    <Badge key={idx} variant="outline" className="text-sm font-normal">
                      {stop}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="w-full">
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto mb-6 grid-cols-2">
          <TabsTrigger value="general">General Search</TabsTrigger>
          <TabsTrigger value="fromto">From - To</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by bus name or location (e.g., Mirpur, Gabtoli, Gulistan)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-base bg-card border-2 focus-visible:ring-2"
            />
          </div>

          <div className="space-y-4">
            {filteredBuses.length === 0 ? (
              <Card className="border-2">
                <CardContent className="pt-6">
                  <p className="text-center text-muted-foreground">
                    No bus routes found. Try searching for a different location or bus name.
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredBuses.map((bus, index) => <BusCard key={index} bus={bus} index={index} />)
            )}
          </div>

          {searchQuery && (
            <p className="text-center text-sm text-muted-foreground mt-6">
              Showing {filteredBuses.length} of {busData.length} bus routes
            </p>
          )}
        </TabsContent>

        <TabsContent value="fromto">
          <div className="mb-8 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="From (e.g., Mirpur, Gabtoli)..."
                  value={fromLocation}
                  onChange={(e) => setFromLocation(e.target.value)}
                  className="pl-12 h-14 text-base bg-card border-2 focus-visible:ring-2"
                />
              </div>
              <div className="relative">
                <ArrowRight className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="To (e.g., Gulistan, Motijheel)..."
                  value={toLocation}
                  onChange={(e) => setToLocation(e.target.value)}
                  className="pl-12 h-14 text-base bg-card border-2 focus-visible:ring-2"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {fromToBuses.length === 0 ? (
              <Card className="border-2">
                <CardContent className="pt-6">
                  <p className="text-center text-muted-foreground">
                    No bus routes found between these locations. Try different locations.
                  </p>
                </CardContent>
              </Card>
            ) : (
              fromToBuses.map((bus, index) => <BusCard key={index} bus={bus} index={index} />)
            )}
          </div>

          {(fromLocation || toLocation) && (
            <p className="text-center text-sm text-muted-foreground mt-6">
              Showing {fromToBuses.length} of {busData.length} bus routes
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
