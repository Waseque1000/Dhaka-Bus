
"use client"
import { useState, useEffect } from "react"
import { Search, Bus, MapPin, Clock, ArrowRight, Info, Map, Navigation } from "lucide-react"

  import { getAllStops, searchBusRoutes, getVisitCount } from './actions'

function BusSearch() {
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [results, setResults] = useState([])
  const [expandedId, setExpandedId] = useState(null)
  const [fromSuggestions, setFromSuggestions] = useState([])
  const [toSuggestions, setToSuggestions] = useState([])
  const [showFromSuggestions, setShowFromSuggestions] = useState(false)
  const [showToSuggestions, setShowToSuggestions] = useState(false)
  const [isLocating, setIsLocating] = useState(false)
  const [allLocations, setAllLocations] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  
  useEffect(() => {
    getAllStops().then(setAllLocations)
  }, [])

  const handleCurrentLocation = async () => {
    setIsLocating(true)

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser")
      setIsLocating(false)
      return
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords
        // Use Nominatim to get the exact neighborhood/suburb in Dhaka
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14&addressdetails=1`)
        const data = await res.json()
        if (data && data.address) {
          const area = data.address.suburb || data.address.neighbourhood || data.address.city_district || data.address.town || data.address.city
          if (area) {
            setFrom(area)
            setShowFromSuggestions(false)
          } else {
            alert("Could not determine your exact neighborhood")
          }
        }
      } catch (error) {
        alert("Error fetching exact location details")
      } finally {
        setIsLocating(false)
      }
    }, (error) => {
      setIsLocating(false)
      if (error.code === 3) {
        alert("Location request timed out. If you are on a Mac, please ensure Location Services are enabled for your browser in System Settings > Privacy & Security.")
      } else {
        alert("Unable to retrieve exact location. Please check browser permissions.")
      }
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 })
  }


  const getSuggestions = (input) => {
    if (!input || input.length < 2) return []
    return allLocations
      .filter(loc => loc.toLowerCase().includes(input.toLowerCase()))
      .slice(0, 8)
  }

  const extractStops = (info) => {
    if (!info) return []
    const routeMatch = info.match(/Route:(.*?)(?:Type:|Time:|$)/)
    if (!routeMatch) return []
    return routeMatch[1]
      .split("⇄")
      .map((stop) => stop.trim())
      .filter((stop) => stop.length > 0)
  }

  const extractTypeAndTime = (info) => {
    if (!info) return { type: "Local Service", time: "Not Specified" }
    const typeMatch = info.match(/Type:\s*([^Time:]+)/)
    const timeMatch = info.match(/Time:\s*(.+)$/)
    
    return {
      type: typeMatch ? typeMatch[1].trim() : "Local Service",
      time: timeMatch ? timeMatch[1].trim() : "Not Specified"
    }
  }

  const handleFromChange = (value) => {
    setFrom(value)
    if (value.length >= 2) {
      setFromSuggestions(getSuggestions(value))
      setShowFromSuggestions(true)
    } else {
      setShowFromSuggestions(false)
    }
  }

  const handleToChange = (value) => {
    setTo(value)
    if (value.length >= 2) {
      setToSuggestions(getSuggestions(value))
      setShowToSuggestions(true)
    } else {
      setShowToSuggestions(false)
    }
  }

  const selectFromSuggestion = (suggestion) => {
    setFrom(suggestion)
    setShowFromSuggestions(false)
  }

  const selectToSuggestion = (suggestion) => {
    setTo(suggestion)
    setShowToSuggestions(false)
  }



  const handleSearch = async () => {
    if (!from && !to) {
      setResults([])
      return
    }
    
    setIsSearching(true)
    try {
      const filtered = await searchBusRoutes(from, to)
      setResults(filtered)
    } finally {
      setIsSearching(false)
    }
  }

  const getBusName = (busStr) => {
    return busStr.split('\n')[0].trim()
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium">From</label>
            <button
              type="button"
              onClick={handleCurrentLocation}
              disabled={isLocating}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium transition disabled:opacity-50"
            >
              {isLocating ? "Locating..." : "Use Current Location"}
            </button>
          </div>
          <div className="relative group">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={from}
              onChange={(e) => handleFromChange(e.target.value)}
              onFocus={() => from.length >= 2 && setShowFromSuggestions(true)}
              placeholder="e.g. Mirpur, Gulshan, Uttara..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {showFromSuggestions && fromSuggestions.length > 0 && (
            <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {fromSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => selectFromSuggestion(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 transition flex items-center gap-2 border-b border-gray-100 last:border-b-0"
                >
                  <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <span className="text-sm">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="relative">
          <label className="block text-sm font-medium mb-2">To</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={to}
              onChange={(e) => handleToChange(e.target.value)}
              onFocus={() => to.length >= 2 && setShowToSuggestions(true)}
              placeholder="e.g. Motijheel, Airport, Gabtoli..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {showToSuggestions && toSuggestions.length > 0 && (
            <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {toSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => selectToSuggestion(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 transition flex items-center gap-2 border-b border-gray-100 last:border-b-0"
                >
                  <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <span className="text-sm">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleSearch}
          className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold flex items-center gap-2 hover:shadow-lg transition"
        >
          <Search className="h-5 w-5" />
          {isSearching ? "Searching..." : "Search Routes"}
        </button>
        {(from || to) && (
          <button
            onClick={() => {
              setFrom("")
              setTo("")
              setResults([])
            }}
            className="px-6 py-3 rounded-full border-2 border-gray-300 hover:border-red-400 hover:text-red-600 font-medium transition"
          >
            Clear
          </button>
        )}
      </div>

      {results.length > 0 && (
        <div className="space-y-4 mt-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Found {results.length} route{results.length !== 1 ? "s" : ""}</h3>
            {(from || to) && (
              <a
                href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent((from || 'Dhaka') + ', Bangladesh')}&destination=${encodeURIComponent((to || 'Dhaka') + ', Bangladesh')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 font-medium transition flex items-center gap-2"
              >
                <Map className="h-4 w-4" />
                View on Map
              </a>
            )}
          </div>
          
          {results.map((route, idx) => {
            const stops = extractStops(route.Information)
            const { type, time } = extractTypeAndTime(route.Information)
            const isExpanded = expandedId === idx
            const displayStops = isExpanded ? stops : stops.slice(0, 5)

            return (
              <div key={idx} className="p-5 rounded-2xl border-2 border-gray-200 hover:border-blue-400 bg-white transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex-shrink-0">
                    <Bus className="h-6 w-6 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">
                      {getBusName(route.Bus)}
                    </h4>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {type && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          <Info className="h-3 w-3" />
                          {type}
                        </span>
                      )}
                      {time && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <Clock className="h-3 w-3" />
                          {time}
                        </span>
                      )}
                    </div>

                    <div className="mb-3">
                      <div className="text-sm font-semibold text-gray-700 mb-2">Route Stops:</div>
                      <div className="flex flex-wrap gap-2">
                        {displayStops.map((stop, i) => (
                          <span key={i} className="inline-flex items-center">
                            <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                              {stop}
                            </span>
                            {i < displayStops.length - 1 && (
                              <ArrowRight className="h-4 w-4 mx-1 text-gray-400" />
                            )}
                          </span>
                        ))}
                        {!isExpanded && stops.length > 5 && (
                          <span className="px-3 py-1.5 text-gray-500 text-sm">
                            +{stops.length - 5} more stops
                          </span>
                        )}
                      </div>
                    </div>

                    {stops.length > 5 && (
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : idx)}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                      >
                        {isExpanded ? "Show less" : "Show all stops"}
                        <ArrowRight className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {results.length === 0 && (from || to) && (
        <div className="text-center py-12">
          <div className="inline-flex p-4 rounded-full bg-gray-100 mb-4">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <p className="text-gray-600 font-medium">No routes found matching your search</p>
          <p className="text-sm text-gray-500 mt-1">Try different location names or check spelling</p>
        </div>
      )}
    </div>
  )
}

export default function Home() {
  const [started, setStarted] = useState(false)
  const [showQuickSearch, setShowQuickSearch] = useState(false)
  const [visitCount, setVisitCount] = useState(null)

  useEffect(() => {
    getVisitCount().then(setVisitCount)
  }, [])

  const scrollToSearch = () => {
    if (!started) {
      setStarted(true)
      setTimeout(() => {
        document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-200">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Bus className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Dhaka Bus Routes
                </span>
                <p className="text-xs text-gray-500 hidden sm:block">Smart commute planning</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={scrollToSearch}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-lg transition-all"
              >
                <Search className="h-4 w-4" />
                <span className="hidden sm:inline text-sm font-medium">Search Routes</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        
        <div className="relative container mx-auto max-w-7xl px-4 pt-8 md:pt-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Live Route Information
              </div>
              
              <h1 className="text-4xl text-black md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Navigate{" "}
                <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Dhaka
                </span>
                {" "}with Confidence
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 mb-10">
                Find the fastest bus routes between any two locations in Dhaka. 
                Save time, avoid hassle, and commute smarter.
              </p>

              <div className="grid grid-cols-3 text-black gap-6 mb-20 mt-16 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80 shadow-lg">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="From "
                    onClick={scrollToSearch}
                    readOnly
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white focus:border-blue-500 focus:outline-none cursor-pointer hover:border-blue-300 transition"
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="To "
                    onClick={scrollToSearch}
                    readOnly
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white focus:border-blue-500 focus:outline-none cursor-pointer hover:border-blue-300 transition"
                  />
                </div>
                <button
                  onClick={scrollToSearch}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Search className="h-5 w-5" />
                  Search
                </button>
              </div>

              <div className="grid grid-cols-3 xl:pb-24 gap-6 mt-6">
                {[
                  { label: "Active Routes", value: "180+" },
                  { label: "Areas Covered", value: "80+" },
                  { label: "Daily Users", value: "15K+" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-2xl md:text-3xl font-bold text-slate-800">{stat.value}</div>
                    <div className="text-sm text-slate-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:block relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl blur-3xl" />
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                <img 
                  src="/bus.png" 
                  alt="BRTC Bus"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-2xl shadow-xl">
                  <div className="text-sm font-semibold">Dhaka Bus Service</div>
                  <div className="text-xs opacity-90">Reliable & Affordable</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {started && (
        <>
          <main className="container text-black mx-auto max-w-7xl px-4 py-16">
            <div id="search-section" className="rounded-3xl bg-white p-6 md:p-26 shadow-2xl border border-slate-200">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">Find Your Route</h2>
                <p className="text-gray-600 mt-1">Search by area names or landmarks</p>
              </div>
              <BusSearch />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm">
                <span className="text-slate-600">💡 Try:</span>
                <span className="font-medium">Mirpur to Gulshan</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm">
                <span className="text-slate-600">🎯 Tip:</span>
                <span className="font-medium">Search single location to see all routes</span>
              </div>
            </div>
          </main>

          <section className="py-16">
            <div className="container mx-auto max-w-7xl px-4">
              <div className="grid text-black md:grid-cols-3 gap-8 pb-10">
                {[
                  {
                    icon: <Search className="h-6 w-6" />,
                    title: "Smart Search",
                    desc: "Find routes using area names, landmarks, or specific locations"
                  },
                  {
                    icon: <Bus className="h-6 w-6" />,
                    title: "Detailed Info",
                    desc: "View complete route stops, timings, and service types"
                  },
                  {
                    icon: <MapPin className="h-6 w-6" />,
                    title: "Wide Coverage",
                    desc: "Comprehensive coverage of all major Dhaka areas"
                  }
                ].map((feature, i) => (
                  <div key={i} className="text-center">
                    <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-slate-600 text-sm">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <footer className="bg-slate-100 border-t pt-10 border-slate-200"> 
              <div className="container mx-auto max-w-7xl px-4 py-6 text-center text-sm text-slate-500">
                <div className="mb-2">
                  &copy; {new Date().getFullYear()} Wasee || Arafat. All rights reserved.
                </div>
                {visitCount !== null && (
                  <div className="inline-flex items-center justify-center bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold border border-blue-100 shadow-sm">
                    🚀 {visitCount.toLocaleString()} total visitors
                  </div>
                )}
              </div>
            </footer>
          </section>
        </>
      )}
    
    </div>
  )
}