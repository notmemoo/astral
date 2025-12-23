// Zodiac signs with their symbols and properties
export const zodiacSigns = [
  { name: "Aries", symbol: "♈", element: "fire", startDegree: 0 },
  { name: "Taurus", symbol: "♉", element: "earth", startDegree: 30 },
  { name: "Gemini", symbol: "♊", element: "air", startDegree: 60 },
  { name: "Cancer", symbol: "♋", element: "water", startDegree: 90 },
  { name: "Leo", symbol: "♌", element: "fire", startDegree: 120 },
  { name: "Virgo", symbol: "♍", element: "earth", startDegree: 150 },
  { name: "Libra", symbol: "♎", element: "air", startDegree: 180 },
  { name: "Scorpio", symbol: "♏", element: "water", startDegree: 210 },
  { name: "Sagittarius", symbol: "♐", element: "fire", startDegree: 240 },
  { name: "Capricorn", symbol: "♑", element: "earth", startDegree: 270 },
  { name: "Aquarius", symbol: "♒", element: "air", startDegree: 300 },
  { name: "Pisces", symbol: "♓", element: "water", startDegree: 330 },
];

// Planet data
export const planets = [
  { name: "Sun", symbol: "☉", color: "#C9A55C" },
  { name: "Moon", symbol: "☽", color: "#E8E8E8" },
  { name: "Mercury", symbol: "☿", color: "#9CA3AF" },
  { name: "Venus", symbol: "♀", color: "#F9A8D4" },
  { name: "Mars", symbol: "♂", color: "#EF4444" },
  { name: "Jupiter", symbol: "♃", color: "#F59E0B" },
  { name: "Saturn", symbol: "♄", color: "#6B7280" },
  { name: "Uranus", symbol: "⛢", color: "#06B6D4" },
  { name: "Neptune", symbol: "♆", color: "#8B5CF6" },
  { name: "Pluto", symbol: "♇", color: "#78716C" },
  { name: "North Node", symbol: "☊", color: "#C9A55C" },
  { name: "Chiron", symbol: "⚷", color: "#84CC16" },
];

// Aspect types
export const aspects = [
  { name: "Conjunction", symbol: "☌", angle: 0, orb: 8, color: "#C9A55C" },
  { name: "Sextile", symbol: "⚹", angle: 60, orb: 6, color: "#22C55E" },
  { name: "Square", symbol: "□", angle: 90, orb: 8, color: "#EF4444" },
  { name: "Trine", symbol: "△", angle: 120, orb: 8, color: "#3B82F6" },
  { name: "Opposition", symbol: "☍", angle: 180, orb: 8, color: "#EF4444" },
];

export interface PlanetPosition {
  planet: string;
  symbol: string;
  sign: string;
  signSymbol: string;
  degree: number; // 0-29 within sign
  totalDegree: number; // 0-359 in zodiac
  retrograde: boolean;
  house: number;
  color: string;
}

export interface AspectData {
  planet1: string;
  planet2: string;
  aspectType: string;
  symbol: string;
  angle: number;
  orb: number;
  color: string;
}

// Calculate Sun sign from birth date (this is accurate!)
export function calculateSunSign(birthDate: string): { sign: string; degree: number; totalDegree: number } {
  const date = new Date(birthDate);
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // Approximate sun positions (these are close but not exact - real API would be precise)
  const sunPositions: { [key: string]: { sign: string; baseDegree: number } } = {
    "3-21": { sign: "Aries", baseDegree: 0 },
    "4-20": { sign: "Taurus", baseDegree: 30 },
    "5-21": { sign: "Gemini", baseDegree: 60 },
    "6-21": { sign: "Cancer", baseDegree: 90 },
    "7-23": { sign: "Leo", baseDegree: 120 },
    "8-23": { sign: "Virgo", baseDegree: 150 },
    "9-23": { sign: "Libra", baseDegree: 180 },
    "10-23": { sign: "Scorpio", baseDegree: 210 },
    "11-22": { sign: "Sagittarius", baseDegree: 240 },
    "12-22": { sign: "Capricorn", baseDegree: 270 },
    "1-20": { sign: "Aquarius", baseDegree: 300 },
    "2-19": { sign: "Pisces", baseDegree: 330 },
  };

  let sign = "Aries";
  let baseDegree = 0;

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    sign = "Aries"; baseDegree = 0;
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    sign = "Taurus"; baseDegree = 30;
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    sign = "Gemini"; baseDegree = 60;
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    sign = "Cancer"; baseDegree = 90;
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    sign = "Leo"; baseDegree = 120;
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    sign = "Virgo"; baseDegree = 150;
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    sign = "Libra"; baseDegree = 180;
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    sign = "Scorpio"; baseDegree = 210;
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    sign = "Sagittarius"; baseDegree = 240;
  } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    sign = "Capricorn"; baseDegree = 270;
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    sign = "Aquarius"; baseDegree = 300;
  } else {
    sign = "Pisces"; baseDegree = 330;
  }

  // Calculate approximate degree within sign (roughly 1 degree per day)
  const degree = Math.floor(Math.random() * 25) + 2; // Mock: 2-27 degrees
  
  return {
    sign,
    degree,
    totalDegree: baseDegree + degree,
  };
}

// Generate mock planetary positions based on birth date
// In production, this would come from an astrology API
export function generateMockPlanetPositions(birthDate: string, birthTime: string | null): PlanetPosition[] {
  const sunData = calculateSunSign(birthDate);
  
  // Use birth date as seed for consistent "random" positions
  const seed = new Date(birthDate).getTime();
  const seededRandom = (offset: number) => {
    const x = Math.sin(seed + offset) * 10000;
    return x - Math.floor(x);
  };

  const positions: PlanetPosition[] = [];

  planets.forEach((planet, index) => {
    let totalDegree: number;
    let retrograde = false;

    if (planet.name === "Sun") {
      totalDegree = sunData.totalDegree;
    } else if (planet.name === "Moon") {
      // Moon moves fast - place it somewhere interesting
      totalDegree = (sunData.totalDegree + 60 + seededRandom(1) * 180) % 360;
    } else if (planet.name === "Mercury") {
      // Mercury stays close to Sun
      totalDegree = (sunData.totalDegree + (seededRandom(2) * 56) - 28) % 360;
      if (totalDegree < 0) totalDegree += 360;
      retrograde = seededRandom(20) > 0.8; // 20% chance retrograde
    } else if (planet.name === "Venus") {
      // Venus stays close to Sun
      totalDegree = (sunData.totalDegree + (seededRandom(3) * 96) - 48) % 360;
      if (totalDegree < 0) totalDegree += 360;
      retrograde = seededRandom(21) > 0.92; // 8% chance retrograde
    } else if (planet.name === "Mars") {
      totalDegree = seededRandom(4) * 360;
      retrograde = seededRandom(22) > 0.9;
    } else if (planet.name === "Jupiter") {
      totalDegree = seededRandom(5) * 360;
      retrograde = seededRandom(23) > 0.67; // Jupiter retro ~4 months/year
    } else if (planet.name === "Saturn") {
      totalDegree = seededRandom(6) * 360;
      retrograde = seededRandom(24) > 0.63;
    } else if (planet.name === "Uranus") {
      totalDegree = seededRandom(7) * 360;
      retrograde = seededRandom(25) > 0.58;
    } else if (planet.name === "Neptune") {
      totalDegree = seededRandom(8) * 360;
      retrograde = seededRandom(26) > 0.58;
    } else if (planet.name === "Pluto") {
      totalDegree = seededRandom(9) * 360;
      retrograde = seededRandom(27) > 0.55;
    } else if (planet.name === "North Node") {
      totalDegree = seededRandom(10) * 360;
      retrograde = true; // North Node is always retrograde (mean node)
    } else if (planet.name === "Chiron") {
      totalDegree = seededRandom(11) * 360;
      retrograde = seededRandom(28) > 0.5;
    } else {
      totalDegree = seededRandom(index) * 360;
    }

    totalDegree = Math.floor(totalDegree);
    const signIndex = Math.floor(totalDegree / 30);
    const degree = totalDegree % 30;
    const sign = zodiacSigns[signIndex];
    
    // Calculate house (simplified - assumes Placidus with birth time)
    // Without birth time, houses are less meaningful
    const house = birthTime 
      ? (Math.floor(totalDegree / 30) % 12) + 1 
      : Math.floor(seededRandom(index + 100) * 12) + 1;

    positions.push({
      planet: planet.name,
      symbol: planet.symbol,
      sign: sign.name,
      signSymbol: sign.symbol,
      degree,
      totalDegree,
      retrograde,
      house,
      color: planet.color,
    });
  });

  return positions;
}

// Calculate aspects between planets
export function calculateAspects(positions: PlanetPosition[]): AspectData[] {
  const aspectList: AspectData[] = [];
  const majorPlanets = positions.filter(p => 
    ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"].includes(p.planet)
  );

  for (let i = 0; i < majorPlanets.length; i++) {
    for (let j = i + 1; j < majorPlanets.length; j++) {
      const planet1 = majorPlanets[i];
      const planet2 = majorPlanets[j];
      
      let angleDiff = Math.abs(planet1.totalDegree - planet2.totalDegree);
      if (angleDiff > 180) angleDiff = 360 - angleDiff;

      for (const aspect of aspects) {
        const orb = Math.abs(angleDiff - aspect.angle);
        if (orb <= aspect.orb) {
          aspectList.push({
            planet1: planet1.planet,
            planet2: planet2.planet,
            aspectType: aspect.name,
            symbol: aspect.symbol,
            angle: aspect.angle,
            orb: Math.round(orb * 10) / 10,
            color: aspect.color,
          });
          break; // Only one aspect per planet pair
        }
      }
    }
  }

  return aspectList;
}

// Convert Tropical positions to Draconic
// Draconic chart: subtract North Node position from all planets
export function convertToDraconic(positions: PlanetPosition[]): PlanetPosition[] {
  const northNode = positions.find(p => p.planet === "North Node");
  if (!northNode) return positions;

  return positions.map(pos => {
    let newTotalDegree = pos.totalDegree - northNode.totalDegree;
    if (newTotalDegree < 0) newTotalDegree += 360;
    
    const signIndex = Math.floor(newTotalDegree / 30);
    const degree = Math.floor(newTotalDegree % 30);
    const sign = zodiacSigns[signIndex];

    return {
      ...pos,
      sign: sign.name,
      signSymbol: sign.symbol,
      degree,
      totalDegree: newTotalDegree,
    };
  });
}

