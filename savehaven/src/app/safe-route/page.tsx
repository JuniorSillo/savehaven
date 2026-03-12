"use client";

import { useState, useEffect } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  MapPin,
  Navigation as NavigationIcon,
  Shield,
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  XCircle
} from "lucide-react";

export default function SafeRoutePage() {
  const [isTracking, setIsTracking] = useState(false);
  const [destination, setDestination] = useState("");
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [eta, setEta] = useState<string | null>(null);
  const [watchers, setWatchers] = useState([
    { id: 1, name: "Trusted Friend", status: "watching" },
    { id: 2, name: "Family Member", status: "notified" },
  ]);

  // Simulate geolocation tracking
  useEffect(() => {
    if (isTracking && "geolocation" in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
        },
        { enableHighAccuracy: true }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, [isTracking]);

  const startTracking = () => {
    if (!destination) {
      alert("Please enter a destination");
      return;
    }
    setIsTracking(true);
    setEta("15 minutes");
    // In production: Start route tracking, notify watchers
  };

  const endTracking = () => {
    setIsTracking(false);
    setEta(null);
    // In production: Send "I'm Safe" notification to watchers
  };

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-background pb-8">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Safe Route Tracker</h1>
            <p className="text-muted-foreground text-lg">
              Let trusted contacts monitor your journey in real-time for added safety
            </p>
          </div>

          {/* Tracking Status */}
          {isTracking ? (
            <Card className="p-6 mb-8 border-2 border-primary bg-primary/5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center animate-pulse">
                    <NavigationIcon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-primary">Tracking Active</h2>
                    <p className="text-sm text-muted-foreground">Your journey is being monitored</p>
                  </div>
                </div>
                <Button
                  variant="destructive"
                  onClick={endTracking}
                  className="gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  I'm Safe
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-background rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Destination</span>
                  </div>
                  <p className="text-sm">{destination}</p>
                </div>

                <div className="bg-background rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Estimated Time</span>
                  </div>
                  <p className="text-sm">{eta}</p>
                </div>

                <div className="bg-background rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Watchers</span>
                  </div>
                  <p className="text-sm">{watchers.length} monitoring</p>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-8 mb-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Start Your Safe Journey</h2>
                <p className="text-muted-foreground">
                  Set your destination and we'll monitor your route to keep you safe
                </p>
              </div>

              <div className="max-w-md mx-auto space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="destination">Where are you going?</Label>
                  <Input
                    id="destination"
                    placeholder="e.g., Home, Work, Friend's House"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>

                <Button
                  onClick={startTracking}
                  className="w-full"
                  size="lg"
                  disabled={!destination}
                >
                  <NavigationIcon className="w-5 h-5 mr-2" />
                  Start Tracking
                </Button>
              </div>
            </Card>
          )}

          {/* Map Placeholder */}
          <Card className="p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4">Route Map</h3>
            <div className="bg-muted rounded-lg h-96 flex items-center justify-center">
              {isTracking ? (
                <div className="text-center space-y-4">
                  <MapPin className="w-16 h-16 text-primary mx-auto" />
                  <p className="text-muted-foreground">
                    Real-time map tracking will appear here
                  </p>
                  {currentLocation && (
                    <p className="text-sm text-muted-foreground">
                      Current: {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground max-w-md mx-auto">
                    <strong>Production:</strong> Integrate Google Maps or Mapbox API to show route,
                    current location, and destination marker.
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                  <p className="text-muted-foreground">Start tracking to view route map</p>
                </div>
              )}
            </div>
          </Card>

          {/* Trusted Watchers */}
          <Card className="p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Trusted Watchers</h3>
              <Button variant="outline" size="sm">
                Add Watcher
              </Button>
            </div>

            <div className="space-y-3">
              {watchers.map((watcher) => (
                <div
                  key={watcher.id}
                  className="flex items-center justify-between p-4 bg-muted rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Eye className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{watcher.name}</p>
                      <p className="text-sm text-muted-foreground capitalize">
                        {isTracking ? "Watching your route" : "Standby"}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <XCircle className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Safety Features */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-6">How It Works</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Real-Time Tracking</h4>
                  <p className="text-sm text-muted-foreground">
                    Your location is monitored continuously. Watchers see approximate progress,
                    not exact coordinates, respecting your privacy.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Deviation Alerts</h4>
                  <p className="text-sm text-muted-foreground">
                    If you deviate from your route or stop for too long, watchers receive
                    an automatic alert to check on you.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">I'm Safe Button</h4>
                  <p className="text-sm text-muted-foreground">
                    Once you reach your destination safely, press the button to notify
                    all watchers and end the tracking session.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Privacy Protected</h4>
                  <p className="text-sm text-muted-foreground">
                    Only people you add as watchers can see your journey. Your exact
                    location is never stored or shared publicly.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
