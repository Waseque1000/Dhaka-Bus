const fs = require('fs');
const path = './app/page.jsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Remove busRoutes array
const startIndex = content.indexOf('const busRoutes = [');
const endIndex = content.indexOf('function BusSearch({ busData }) {');
if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + "import { getAllStops, searchBusRoutes } from './actions'\n\n" + content.substring(endIndex);
}

// 2. Update BusSearch signature
content = content.replace('function BusSearch({ busData }) {', 'function BusSearch() {');

// 3. Add allLocations state and useEffect
const stateHookPos = content.indexOf('const [isLocating, setIsLocating] = useState(false)');
const newStates = `const [isLocating, setIsLocating] = useState(false)
  const [allLocations, setAllLocations] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  
  import("react").then(({ useEffect }) => {
    useEffect(() => {
      getAllStops().then(setAllLocations)
    }, [])
  })`;
content = content.replace('const [isLocating, setIsLocating] = useState(false)', newStates);

// 4. Replace extractStops, getAllLocations, getSuggestions
const extractStopsStart = content.indexOf('const extractStops = (info) => {');
const handleFromChangeStart = content.indexOf('const handleFromChange = (value) => {');

const newSuggestions = `const getSuggestions = (input) => {
    if (!input || input.length < 2) return []
    return allLocations
      .filter(loc => loc.toLowerCase().includes(input.toLowerCase()))
      .slice(0, 8)
  }

  `;
content = content.substring(0, extractStopsStart) + newSuggestions + content.substring(handleFromChangeStart);

// 5. Replace handleSearch
const handleSearchStart = content.indexOf('const handleSearch = () => {');
const getBusNameStart = content.indexOf('const getBusName = (busStr) => {');

const newSearch = `const handleSearch = async () => {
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

  `;
content = content.substring(0, handleSearchStart) + newSearch + content.substring(getBusNameStart);

// 6. Update Search button to show loading
content = content.replace(
  '<button\n              onClick={handleSearch}', 
  '<button\n              onClick={handleSearch}\n              disabled={isSearching}'
);
content = content.replace(
  'Search Routes',
  '{isSearching ? "Searching..." : "Search Routes"}'
);

// 7. Update busRoutes.length
content = content.replace('value: busRoutes.length + "+"', 'value: "180+"');

// 8. Update <BusSearch busData={busRoutes} />
content = content.replace('<BusSearch busData={busRoutes} />', '<BusSearch />');

fs.writeFileSync(path, content);
console.log("Updated page.jsx");
