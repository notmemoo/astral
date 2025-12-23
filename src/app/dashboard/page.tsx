"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import NatalChart from "@/components/NatalChart";
import { generateMockPlanetPositions } from "@/lib/astrology";

interface BirthData {
  id: string;
  name: string;
  birth_date: string;
  birth_time: string | null;
  birth_time_unknown: boolean;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

interface Profile {
  full_name: string | null;
  email: string;
}

// Mock transits - in production, calculate from astrology API
const mockTransits = [
  {
    planet: "Saturn",
    aspect: "trine",
    natalPlanet: "Sun",
    description: "A period of steady progress and recognition for your efforts.",
    intensity: "moderate",
  },
  {
    planet: "Jupiter",
    aspect: "conjunct",
    natalPlanet: "Moon",
    description: "Emotional expansion and optimism. Good time for personal growth.",
    intensity: "strong",
  },
  {
    planet: "Mars",
    aspect: "square",
    natalPlanet: "Mercury",
    description: "Mental tension. Be mindful of impulsive communication.",
    intensity: "challenging",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "transits" | "chart">("overview");
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [birthData, setBirthData] = useState<BirthData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();
      
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push("/login");
        return;
      }

      // Fetch profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("full_name, email")
        .eq("id", user.id)
        .single();

      if (profileData) {
        setProfile(profileData);
      }

      // Fetch birth data
      const { data: birthDataResult } = await supabase
        .from("birth_data")
        .select("*")
        .eq("user_id", user.id)
        .eq("is_primary", true)
        .single();

      if (birthDataResult) {
        setBirthData(birthDataResult);
      } else {
        // No birth data - redirect to onboarding
        router.push("/onboarding");
        return;
      }

      setLoading(false);
      setIsVisible(true);
    };

    fetchData();
  }, [router]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  // Generate planetary positions for this user
  const planetPositions = useMemo(() => {
    if (!birthData) return null;
    return generateMockPlanetPositions(birthData.birth_date, birthData.birth_time);
  }, [birthData]);

  // Get specific planet signs
  const getSunSign = () => planetPositions?.find(p => p.planet === "Sun")?.sign || "Unknown";
  const getMoonSign = () => planetPositions?.find(p => p.planet === "Moon")?.sign || "Unknown";
  const getRisingSign = () => {
    if (birthData?.birth_time_unknown) return null;
    // Mock rising sign based on birth time (in reality this needs precise calculation)
    const signs = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", 
                   "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
    if (!birthData?.birth_time) return null;
    const [hours] = birthData.birth_time.split(":").map(Number);
    return signs[Math.floor(hours / 2) % 12];
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-void flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-ivory-500 text-sm">Loading your chart...</p>
        </div>
      </main>
    );
  }

  const displayName = birthData?.name || profile?.full_name || "Stargazer";

  return (
    <main className="min-h-screen bg-void">
      {/* Navigation */}
      <nav className="border-b border-ivory-500/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="font-display text-xl font-light text-ivory-100">
              Astral
            </Link>
            <div className="flex items-center gap-6">
              <Link 
                href="/onboarding"
                className="text-xs tracking-widest uppercase text-ivory-500 hover:text-ivory-100 transition-colors"
              >
                Edit Profile
              </Link>
              <button 
                onClick={handleSignOut}
                className="text-xs tracking-widest uppercase text-ivory-500 hover:text-ivory-100 transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-xs tracking-ultra uppercase text-ivory-500 mb-2">
            Welcome back
          </p>
          <h1 className="font-display text-4xl font-light">
            {displayName}
          </h1>
        </div>

        {/* Quick Stats */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          <div className="bg-void-800 border border-ivory-500/10 p-6 hover:border-accent-gold/30 transition-colors duration-300 group">
            <p className="text-xs tracking-widest uppercase text-ivory-600 mb-2">
              Sun
            </p>
            <p className="font-display text-2xl text-ivory-100 group-hover:text-accent-gold transition-colors">
              {getSunSign()}
            </p>
            <p className="text-xs text-ivory-600 mt-1">
              {planetPositions?.find(p => p.planet === "Sun")?.degree}° {planetPositions?.find(p => p.planet === "Sun")?.signSymbol}
            </p>
          </div>
          <div className="bg-void-800 border border-ivory-500/10 p-6 hover:border-accent-gold/30 transition-colors duration-300 group">
            <p className="text-xs tracking-widest uppercase text-ivory-600 mb-2">
              Moon
            </p>
            <p className="font-display text-2xl text-ivory-100 group-hover:text-accent-gold transition-colors">
              {getMoonSign()}
            </p>
            <p className="text-xs text-ivory-600 mt-1">
              {planetPositions?.find(p => p.planet === "Moon")?.degree}° {planetPositions?.find(p => p.planet === "Moon")?.signSymbol}
            </p>
          </div>
          <div className="bg-void-800 border border-ivory-500/10 p-6 hover:border-accent-gold/30 transition-colors duration-300 group">
            <p className="text-xs tracking-widest uppercase text-ivory-600 mb-2">
              Rising
            </p>
            {getRisingSign() ? (
              <>
                <p className="font-display text-2xl text-ivory-100 group-hover:text-accent-gold transition-colors">
                  {getRisingSign()}
                </p>
                <p className="text-xs text-ivory-600 mt-1">Ascendant</p>
              </>
            ) : (
              <p className="font-display text-lg text-ivory-500">
                Requires birth time
              </p>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div
          className={`flex gap-8 border-b border-ivory-500/10 mb-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          {[
            { id: "overview", label: "Overview" },
            { id: "transits", label: "Transits" },
            { id: "chart", label: "Chart" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`pb-4 text-xs tracking-widest uppercase transition-all duration-300 relative ${
                activeTab === tab.id
                  ? "text-ivory-100"
                  : "text-ivory-500 hover:text-ivory-300"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-px bg-accent-gold" />
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          {activeTab === "overview" && birthData && (
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Birth Data Card */}
              <div className="bg-void-800 border border-ivory-500/10 p-8">
                <h2 className="text-xs tracking-widest uppercase text-ivory-500 mb-6">
                  Birth Data
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-ivory-600 mb-1">Date</p>
                    <p className="text-ivory-200">
                      {new Date(birthData.birth_date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-ivory-600 mb-1">Time</p>
                    <p className="text-ivory-200">
                      {birthData.birth_time_unknown 
                        ? "Unknown (using noon)" 
                        : birthData.birth_time || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-ivory-600 mb-1">Location</p>
                    <p className="text-ivory-200">
                      {birthData.city}, {birthData.country}
                    </p>
                    <p className="text-xs text-ivory-600 mt-1">
                      {birthData.latitude.toFixed(4)}°, {birthData.longitude.toFixed(4)}°
                    </p>
                  </div>
                </div>
                <Link 
                  href="/onboarding"
                  className="inline-block mt-6 text-xs tracking-widest uppercase text-accent-gold hover:text-ivory-100 transition-colors"
                >
                  Edit Birth Data →
                </Link>
              </div>

              {/* Today's Transits Card */}
              <div className="bg-void-800 border border-ivory-500/10 p-8">
                <h2 className="text-xs tracking-widest uppercase text-ivory-500 mb-6">
                  Today&apos;s Key Transits
                </h2>
                <div className="space-y-4">
                  {mockTransits.slice(0, 2).map((transit, index) => (
                    <div
                      key={index}
                      className="pb-4 border-b border-ivory-500/10 last:border-0"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-ivory-100">
                          {transit.planet}
                        </span>
                        <span className="text-ivory-600">{transit.aspect}</span>
                        <span className="text-ivory-100">
                          {transit.natalPlanet}
                        </span>
                        <span
                          className={`ml-auto text-xs px-2 py-0.5 ${
                            transit.intensity === "strong"
                              ? "bg-accent-gold/20 text-accent-gold"
                              : transit.intensity === "challenging"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-ivory-500/20 text-ivory-400"
                          }`}
                        >
                          {transit.intensity}
                        </span>
                      </div>
                      <p className="text-sm text-ivory-500">
                        {transit.description}
                      </p>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setActiveTab("transits")}
                  className="mt-4 text-xs tracking-widest uppercase text-accent-gold hover:text-ivory-100 transition-colors"
                >
                  View All Transits →
                </button>
              </div>
            </div>
          )}

          {activeTab === "transits" && (
            <div className="bg-void-800 border border-ivory-500/10 p-8">
              <h2 className="text-xs tracking-widest uppercase text-ivory-500 mb-6">
                Current Transits
              </h2>
              <p className="text-ivory-500 mb-6 text-sm">
                Transit calculations require an astrology API integration. Coming soon!
              </p>
              <div className="space-y-6">
                {mockTransits.map((transit, index) => (
                  <div
                    key={index}
                    className="pb-6 border-b border-ivory-500/10 last:border-0"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-display text-xl text-ivory-100">
                        {transit.planet}
                      </span>
                      <span className="text-ivory-600 text-sm">{transit.aspect}</span>
                      <span className="font-display text-xl text-ivory-100">
                        {transit.natalPlanet}
                      </span>
                      <span
                        className={`ml-auto text-xs px-3 py-1 ${
                          transit.intensity === "strong"
                            ? "bg-accent-gold/20 text-accent-gold"
                            : transit.intensity === "challenging"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-ivory-500/20 text-ivory-400"
                        }`}
                      >
                        {transit.intensity}
                      </span>
                    </div>
                    <p className="text-ivory-400 leading-relaxed">
                      {transit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "chart" && birthData && (
            <div className="bg-void-800 border border-ivory-500/10 p-8">
              <NatalChart
                birthDate={birthData.birth_date}
                birthTime={birthData.birth_time}
                birthTimeUnknown={birthData.birth_time_unknown}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

