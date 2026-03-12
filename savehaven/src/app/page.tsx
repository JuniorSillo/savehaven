"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Users, Heart, Phone, MapPin, Lock } from "lucide-react";
import Link from "next/link";
import GBVAwarenessButton from "@/components/ui/GBVAwarenessButton";
import { SignUpButton } from "@clerk/nextjs";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium">Protected & Confidential</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Creating a Safer South Africa for Survivors of Abuse
            </h1>

            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              SafeHaven SA is a secure platform providing real-time safety features,
              community support, and essential resources for Gender-Based Violence survivors.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 h-auto"
                >
                  Join the Community
                </Button>
              </SignUpButton>

              <GBVAwarenessButton />
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
                  fill="currentColor"
                  className="text-background"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6 text-center space-y-2 border-2 hover:border-primary smooth-transition">
              <div className="text-4xl font-bold text-primary">1 in 5</div>
              <p className="text-muted-foreground">South African women experience physical violence</p>
            </Card>
            <Card className="p-6 text-center space-y-2 border-2 hover:border-primary smooth-transition">
              <div className="text-4xl font-bold text-primary">24/7</div>
              <p className="text-muted-foreground">Access to emergency support and resources</p>
            </Card>
            <Card className="p-6 text-center space-y-2 border-2 hover:border-primary smooth-transition">
              <div className="text-4xl font-bold text-primary">100%</div>
              <p className="text-muted-foreground">Private and secure - your safety is our priority</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How SafeHaven Protects You</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed with your safety and privacy in mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature Cards */}
            <Card className="p-8 space-y-4 hover:shadow-lg smooth-transition">
              <div className="w-14 h-14 bg-destructive/10 rounded-full flex items-center justify-center">
                <Phone className="w-7 h-7 text-destructive" />
              </div>
              <h3 className="text-2xl font-semibold">Emergency Panic Button</h3>
              <p className="text-muted-foreground">
                Silent alert system that instantly notifies your emergency contacts and captures
                location + audio evidence for your safety.
              </p>
            </Card>

            <Card className="p-8 space-y-4 hover:shadow-lg smooth-transition">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Voices of Courage</h3>
              <p className="text-muted-foreground">
                Share your story anonymously, connect with other survivors, and find strength
                in a supportive community that understands.
              </p>
            </Card>

            <Card className="p-8 space-y-4 hover:shadow-lg smooth-transition">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Find Help Nearby</h3>
              <p className="text-muted-foreground">
                Access trusted shelters, counselors, legal aid, and medical facilities in your
                area. Help is always within reach.
              </p>
            </Card>

            <Card className="p-8 space-y-4 hover:shadow-lg smooth-transition">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                <Lock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Evidence Storage</h3>
              <p className="text-muted-foreground">
                Securely store photos, recordings, and documentation. Build your case with
                timestamped, encrypted evidence.
              </p>
            </Card>

            <Card className="p-8 space-y-4 hover:shadow-lg smooth-transition">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Privacy First</h3>
              <p className="text-muted-foreground">
                Your location and personal data remain private. You control who sees what,
                and when. Complete anonymity available.
              </p>
            </Card>

            <Card className="p-8 space-y-4 hover:shadow-lg smooth-transition">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                <Heart className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Support Resources</h3>
              <p className="text-muted-foreground">
                Step-by-step guides on reporting abuse, legal rights, counseling options,
                and recovery resources tailored for South Africa.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Numbers Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Need Immediate Help?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 space-y-3 border-2 border-destructive/20">
                <h3 className="text-xl font-semibold">SAPS Emergency</h3>
                <a href="tel:10111" className="block">
                  <Button size="lg" variant="destructive" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    10111
                  </Button>
                </a>
              </Card>

              <Card className="p-6 space-y-3 border-2 border-primary/20">
                <h3 className="text-xl font-semibold">GBV Command Centre</h3>
                <a href="tel:0800428428" className="block">
                  <Button size="lg" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    0800 428 428
                  </Button>
                </a>
              </Card>

              <Card className="p-6 space-y-3 border-2 border-primary/20">
                <h3 className="text-xl font-semibold">POWA (People Opposing Women Abuse)</h3>
                <a href="tel:0117881706" className="block">
                  <Button size="lg" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    011 788 1706
                  </Button>
                </a>
              </Card>

              <Card className="p-6 space-y-3 border-2 border-primary/20">
                <h3 className="text-xl font-semibold">Childline South Africa</h3>
                <a href="tel:0800055555" className="block">
                  <Button size="lg" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    0800 055 555
                  </Button>
                </a>
              </Card>
            </div>

            <p className="text-center text-muted-foreground mt-8">
              These numbers are available 24/7. You don't need to create an account to access help.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            You Are Not Alone
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90">
            Join thousands of survivors finding safety, support, and hope through SafeHaven SA.
          </p>
          <SignUpButton mode="modal">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-6 h-auto"
            >
              Get Started - It's Free & Secure
            </Button>
          </SignUpButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/30 border-t">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-primary">
              <Shield className="w-8 h-8" />
              <span className="text-2xl font-bold">SafeHaven SA</span>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A secure platform protecting and empowering Gender-Based Violence survivors across South Africa.
              Your privacy and safety are our highest priority.
            </p>
            <div className="pt-4 text-sm text-muted-foreground">
              <p>© 2025 SafeHaven SA. All rights reserved.</p>
              <p className="mt-2">
                Emergency? Call <a href="tel:10111" className="text-primary hover:underline font-semibold">10111</a> or{" "}
                <a href="tel:0800428428" className="text-primary hover:underline font-semibold">0800 428 428</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}