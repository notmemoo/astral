"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { cities, type City } from "@/lib/cities";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  
  // Form data
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [timeUnknown, setTimeUnknown] = useState(false);
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<City | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
      }
    };
    checkUser();
  }, []);

  // Filter locations based on query (show max 10 results)
  const filteredLocations = locationQuery.length > 0
    ? cities
        .filter(
          (loc) =>
            loc.city.toLowerCase().includes(locationQuery.toLowerCase()) ||
            loc.country.toLowerCase().includes(locationQuery.toLowerCase())
        )
        .slice(0, 10)
    : [];

  const handleLocationSelect = (location: City) => {
    setSelectedLocation(location);
    setLocationQuery(`${location.city}, ${location.country}`);
    setShowSuggestions(false);
  };

  const handleSubmit = async () => {
    if (!selectedLocation) return;
    
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        // If not logged in, redirect to signup
        router.push("/signup");
        return;
      }

      // Update profile with name
      const { error: profileError } = await supabase
        .from("profiles")
        .update({ full_name: name, updated_at: new Date().toISOString() })
        .eq("id", user.id);

      if (profileError) {
        console.error("Profile update error:", profileError);
        // Don't fail if profile update fails - continue with birth data
      }

      // Insert birth data
      const { error: birthDataError } = await supabase
        .from("birth_data")
        .insert({
          user_id: user.id,
          name: name,
          birth_date: birthDate,
          birth_time: timeUnknown ? null : birthTime,
          birth_time_unknown: timeUnknown,
          city: selectedLocation.city,
          country: selectedLocation.country,
          latitude: selectedLocation.latitude,
          longitude: selectedLocation.longitude,
          timezone: selectedLocation.timezone,
          is_primary: true,
        });

      if (birthDataError) {
        throw birthDataError;
      }

      // Success! Redirect to dashboard
      router.push("/dashboard");
      
    } catch (err) {
      console.error("Error saving data:", err);
      setError("Failed to save your data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const canProceed = () => {
    if (step === 1) return name.trim().length >= 2;
    if (step === 2) return birthDate !== "";
    if (step === 3) return timeUnknown || birthTime !== "";
    if (step === 4) return selectedLocation !== null;
    return false;
  };

  return (
    <main className="min-h-screen bg-void flex items-center justify-center px-6 py-12">
      {/* Background accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-gold/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-lg relative z-10">
        {/* Logo */}
        <Link href="/" className="block text-center mb-8">
          <span className="font-display text-2xl font-light tracking-wide text-ivory-100">
            Astral
          </span>
        </Link>

        {/* Progress bar */}
        <div className="flex items-center gap-2 mb-12">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 transition-all duration-500 ${
                s <= step ? "bg-accent-gold" : "bg-ivory-500/20"
              }`}
            />
          ))}
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Step 1: Name */}
        {step === 1 && (
          <div className="animate-fade-in">
            <p className="text-xs tracking-ultra uppercase text-ivory-500 mb-4">
              Step 1 of 4
            </p>
            <h1 className="font-display text-3xl font-light mb-3">
              What should we call you?
            </h1>
            <p className="text-ivory-500 text-sm mb-8">
              This name will appear on your charts and reports.
            </p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-void-800 border border-ivory-500/20 px-4 py-4 text-xl text-ivory-100 placeholder-ivory-600 focus:border-accent-gold focus:outline-none transition-colors duration-300"
              autoFocus
            />
          </div>
        )}

        {/* Step 2: Birth Date */}
        {step === 2 && (
          <div className="animate-fade-in">
            <p className="text-xs tracking-ultra uppercase text-ivory-500 mb-4">
              Step 2 of 4
            </p>
            <h1 className="font-display text-3xl font-light mb-3">
              When were you born?
            </h1>
            <p className="text-ivory-500 text-sm mb-8">
              Your birth date determines your Sun sign and planetary positions.
            </p>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full bg-void-800 border border-ivory-500/20 px-4 py-4 text-xl text-ivory-100 focus:border-accent-gold focus:outline-none transition-colors duration-300 [color-scheme:dark]"
              autoFocus
            />
          </div>
        )}

        {/* Step 3: Birth Time */}
        {step === 3 && (
          <div className="animate-fade-in">
            <p className="text-xs tracking-ultra uppercase text-ivory-500 mb-4">
              Step 3 of 4
            </p>
            <h1 className="font-display text-3xl font-light mb-3">
              What time were you born?
            </h1>
            <p className="text-ivory-500 text-sm mb-8">
              Birth time determines your Rising sign and house placements.
              Check your birth certificate if unsure.
            </p>
            <input
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              disabled={timeUnknown}
              className="w-full bg-void-800 border border-ivory-500/20 px-4 py-4 text-xl text-ivory-100 focus:border-accent-gold focus:outline-none transition-colors duration-300 disabled:opacity-50 [color-scheme:dark]"
              autoFocus
            />
            <label className="flex items-center gap-3 mt-4 cursor-pointer group">
              <div
                className={`w-5 h-5 border transition-all duration-300 flex items-center justify-center ${
                  timeUnknown
                    ? "bg-accent-gold border-accent-gold"
                    : "border-ivory-500/30 group-hover:border-ivory-500/50"
                }`}
                onClick={() => setTimeUnknown(!timeUnknown)}
              >
                {timeUnknown && (
                  <svg className="w-3 h-3 text-void-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-ivory-400">I don&apos;t know my birth time</span>
            </label>
            {timeUnknown && (
              <p className="text-xs text-ivory-600 mt-3 italic">
                Without birth time, we&apos;ll use noon as default. Your Rising sign and houses won&apos;t be accurate, but planets and aspects will be.
              </p>
            )}
          </div>
        )}

        {/* Step 4: Birth Location */}
        {step === 4 && (
          <div className="animate-fade-in">
            <p className="text-xs tracking-ultra uppercase text-ivory-500 mb-4">
              Step 4 of 4
            </p>
            <h1 className="font-display text-3xl font-light mb-3">
              Where were you born?
            </h1>
            <p className="text-ivory-500 text-sm mb-8">
              Location is essential for calculating your exact chart positions.
            </p>
            <div className="relative">
              <input
                type="text"
                value={locationQuery}
                onChange={(e) => {
                  setLocationQuery(e.target.value);
                  setShowSuggestions(true);
                  setSelectedLocation(null);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search for a city..."
                className="w-full bg-void-800 border border-ivory-500/20 px-4 py-4 text-xl text-ivory-100 placeholder-ivory-600 focus:border-accent-gold focus:outline-none transition-colors duration-300"
                autoFocus
              />
              
              {/* Location suggestions */}
              {showSuggestions && locationQuery.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-void-800 border border-ivory-500/20 max-h-64 overflow-y-auto z-10">
                  {filteredLocations.length > 0 ? (
                    filteredLocations.map((loc) => (
                      <button
                        key={`${loc.city}-${loc.country}`}
                        type="button"
                        onClick={() => handleLocationSelect(loc)}
                        className="w-full text-left px-4 py-3 hover:bg-ivory-500/10 transition-colors duration-200"
                      >
                        <span className="text-ivory-100">{loc.city}</span>
                        <span className="text-ivory-500">, {loc.country}</span>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-ivory-500 text-sm">
                      No locations found. Try a different search.
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {selectedLocation && (
              <div className="mt-4 p-4 bg-void-800 border border-accent-gold/20">
                <p className="text-xs tracking-widest uppercase text-accent-gold mb-2">
                  Selected Location
                </p>
                <p className="text-ivory-100">
                  {selectedLocation.city}, {selectedLocation.country}
                </p>
                <p className="text-xs text-ivory-500 mt-1">
                  {selectedLocation.latitude.toFixed(4)}°, {selectedLocation.longitude.toFixed(4)}° · {selectedLocation.timezone}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-12">
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className={`text-xs tracking-widest uppercase text-ivory-500 hover:text-ivory-100 transition-colors duration-300 ${
              step === 1 ? "invisible" : ""
            }`}
          >
            ← Back
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
              className="bg-accent-gold text-void-950 px-8 py-3 text-xs tracking-widest uppercase font-medium hover:bg-ivory-100 transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canProceed() || loading}
              className="bg-accent-gold text-void-950 px-8 py-3 text-xs tracking-widest uppercase font-medium hover:bg-ivory-100 transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : "Generate My Chart"}
            </button>
          )}
        </div>

        {/* Summary at step 4 */}
        {step === 4 && name && birthDate && (
          <div className="mt-12 pt-8 border-t border-ivory-500/10">
            <p className="text-xs tracking-widest uppercase text-ivory-600 mb-4">
              Summary
            </p>
            <div className="space-y-2 text-sm">
              <p className="text-ivory-400">
                <span className="text-ivory-600">Name:</span> {name}
              </p>
              <p className="text-ivory-400">
                <span className="text-ivory-600">Born:</span>{" "}
                {new Date(birthDate).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
                {birthTime && !timeUnknown && ` at ${birthTime}`}
                {timeUnknown && " (time unknown)"}
              </p>
            </div>
          </div>
        )}

        {/* Not logged in hint */}
        {!userId && (
          <p className="text-center mt-8 text-xs text-ivory-600">
            You&apos;ll need to{" "}
            <Link href="/signup" className="text-accent-gold hover:text-ivory-100">
              create an account
            </Link>
            {" "}to save your chart.
          </p>
        )}
      </div>
    </main>
  );
}

