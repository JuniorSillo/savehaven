"use client";

import { useState } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertCircle,
  Shield,
  MapPin,
  Mic,
  Phone,
  Heart,
  MessageSquare,
  CheckCircle2
} from "lucide-react";

export default function DashboardPage() {
  const [panicActive, setPanicActive] = useState(false);
  const [caseId, setCaseId] = useState<string | null>(null);

  const handlePanicButton = async () => {
    setPanicActive(true);

    // Simulate panic alert activation
    const newCaseId = `SH${Date.now()}`;

    // In a real app, this would:
    // 1. Get GPS coordinates
    // 2. Start audio recording
    // 3. Send alert to emergency contacts
    // 4. Store evidence in Firebase

    setTimeout(() => {
      setCaseId(newCaseId);
    }, 2000);
  };

  const resetPanic = () => {
    setPanicActive(false);
    setCaseId(null);
  };

  // Mock recent community posts
  const recentPosts = [
    {
      id: 1,
      author: "Anonymous Survivor",
      content: "It's been 6 months since I left. Every day gets a little easier. To anyone reading this: you are stronger than you know.",
      likes: 24,
      comments: 8,
    },
    {
      id: 2,
      author: "Hope24",
      content: "Just got my first job after escaping. Thank you to this community for all the support and resources.",
      likes: 42,
      comments: 12,
    },
  ];

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-background pb-20 md:pb-8">
        <div className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome to SafeHaven</h1>
            <p className="text-muted-foreground text-lg">You're safe here. We're here to support you.</p>
          </div>

          {/* Panic Button Section */}
          <Card className="mb-8 overflow-hidden">
            <div className="bg-gradient-to-br from-destructive/10 to-destructive/5 p-6 md:p-8">
              {!panicActive ? (
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-2 text-destructive mb-4">
                    <AlertCircle className="w-6 h-6" />
                    <h2 className="text-2xl font-bold">Emergency Alert</h2>
                  </div>

                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Press the button below to silently alert your emergency contacts and record evidence.
                    Your location and audio will be captured securely.
                  </p>

                  <Button
                    size="lg"
                    variant="destructive"
                    onClick={handlePanicButton}
                    className="w-full max-w-md mx-auto h-24 text-2xl font-bold panic-pulse mt-6"
                  >
                    <Shield className="w-8 h-8 mr-3" />
                    ACTIVATE PANIC ALERT
                  </Button>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 max-w-3xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      GPS Location Tracking
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mic className="w-4 h-4" />
                      Audio Evidence Recording
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      Emergency Contact Alert
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-6">
                  {!caseId ? (
                    <>
                      <div className="flex items-center justify-center">
                        <div className="w-16 h-16 border-4 border-destructive border-t-transparent rounded-full animate-spin" />
                      </div>
                      <h2 className="text-2xl font-bold text-destructive">Activating Emergency Alert...</h2>
                      <p className="text-muted-foreground">
                        Recording location and audio evidence. Stay safe.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-center">
                        <CheckCircle2 className="w-16 h-16 text-green-500" />
                      </div>
                      <h2 className="text-2xl font-bold text-green-600">Help is on the way</h2>
                      <Alert className="max-w-md mx-auto border-green-500/50">
                        <AlertDescription className="text-center">
                          <strong>Case ID: {caseId}</strong>
                          <p className="mt-2 text-sm">
                            Your emergency contacts have been notified. Evidence has been saved securely.
                          </p>
                        </AlertDescription>
                      </Alert>
                      <Button
                        variant="outline"
                        onClick={resetPanic}
                        className="mt-4"
                      >
                        Close Alert
                      </Button>
                    </>
                  )}
                </div>
              )}
            </div>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6 hover:shadow-lg smooth-transition cursor-pointer border-2 hover:border-primary">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Get Help Now</h3>
                  <p className="text-sm text-muted-foreground">Emergency resources</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg smooth-transition cursor-pointer border-2 hover:border-primary">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Share Your Story</h3>
                  <p className="text-sm text-muted-foreground">Connect with community</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg smooth-transition cursor-pointer border-2 hover:border-primary">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Find Shelter</h3>
                  <p className="text-sm text-muted-foreground">Nearby safe spaces</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Voices of Courage - Recent Posts */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Voices of Courage</h2>
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <Card key={post.id} className="p-6 hover:shadow-lg smooth-transition">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Shield className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-semibold">{post.author}</span>
                    </div>

                    <p className="text-foreground">{post.content}</p>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground pt-2">
                      <button className="flex items-center gap-1 hover:text-primary smooth-transition">
                        <Heart className="w-4 h-4" />
                        {post.likes}
                      </button>
                      <button className="flex items-center gap-1 hover:text-primary smooth-transition">
                        <MessageSquare className="w-4 h-4" />
                        {post.comments}
                      </button>
                    </div>
                  </div>
                </Card>
              ))}

              <Button variant="outline" className="w-full">
                View All Posts
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden z-40">
        <div className="grid grid-cols-4 gap-1 p-2">
          <Button variant="ghost" className="flex-col h-auto py-2">
            <Phone className="w-5 h-5 mb-1" />
            <span className="text-xs">Help</span>
          </Button>
          <Button variant="ghost" className="flex-col h-auto py-2">
            <MessageSquare className="w-5 h-5 mb-1" />
            <span className="text-xs">Community</span>
          </Button>
          <Button variant="ghost" className="flex-col h-auto py-2 text-destructive">
            <AlertCircle className="w-5 h-5 mb-1" />
            <span className="text-xs">Panic</span>
          </Button>
          <Button variant="ghost" className="flex-col h-auto py-2">
            <Shield className="w-5 h-5 mb-1" />
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </div>
    </>
  );
}
