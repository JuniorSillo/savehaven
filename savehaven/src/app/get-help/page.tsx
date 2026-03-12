"use client";

import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Phone,
  MapPin,
  FileText,
  AlertCircle,
  ExternalLink,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function GetHelpPage() {
  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-background pb-8">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Get Help Now</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Immediate support, resources, and guidance for your safety and wellbeing
            </p>
          </div>

          {/* Emergency Alert */}
          <Card className="mb-8 p-6 border-2 border-destructive/50 bg-destructive/5">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-bold mb-2">In Immediate Danger?</h2>
                <p className="text-muted-foreground mb-4">
                  If you are in immediate danger, call emergency services or use the panic button on your dashboard.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="tel:10111">
                    <Button variant="destructive" size="lg">
                      <Phone className="w-5 h-5 mr-2" />
                      Call 10111 (SAPS)
                    </Button>
                  </a>
                  <a href="tel:0800428428">
                    <Button variant="destructive" size="lg">
                      <Phone className="w-5 h-5 mr-2" />
                      GBV Hotline
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </Card>

          {/* Emergency Contacts */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">24/7 Emergency Contacts</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">SAPS Emergency Services</h3>
                  <p className="text-sm text-muted-foreground">South African Police Service - 24/7</p>
                </div>
                <a href="tel:10111" className="block">
                  <Button size="lg" variant="destructive" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    10111
                  </Button>
                </a>
              </Card>

              <Card className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">GBV Command Centre</h3>
                  <p className="text-sm text-muted-foreground">National hotline for GBV support</p>
                </div>
                <a href="tel:0800428428" className="block">
                  <Button size="lg" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    0800 428 428
                  </Button>
                </a>
              </Card>

              <Card className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">POWA</h3>
                  <p className="text-sm text-muted-foreground">People Opposing Women Abuse</p>
                </div>
                <a href="tel:0117881706" className="block">
                  <Button size="lg" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    011 788 1706
                  </Button>
                </a>
              </Card>

              <Card className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">Childline SA</h3>
                  <p className="text-sm text-muted-foreground">Support for children and youth</p>
                </div>
                <a href="tel:0800055555" className="block">
                  <Button size="lg" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    0800 055 555
                  </Button>
                </a>
              </Card>

              <Card className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">Lifeline South Africa</h3>
                  <p className="text-sm text-muted-foreground">Crisis counseling and support</p>
                </div>
                <a href="tel:0861322322" className="block">
                  <Button size="lg" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    0861 322 322
                  </Button>
                </a>
              </Card>

              <Card className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">Stop Gender Violence</h3>
                  <p className="text-sm text-muted-foreground">Counseling and legal assistance</p>
                </div>
                <a href="tel:0800150150" className="block">
                  <Button size="lg" className="w-full text-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    0800 150 150
                  </Button>
                </a>
              </Card>
            </div>
          </section>

          {/* Find Nearby Services */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Find Nearby Services</h2>

            <Card className="p-6 mb-6">
              <div className="flex gap-2">
                <Input
                  placeholder="Search for shelters, counselors, legal aid..."
                  className="flex-1"
                />
                <Button>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 hover:shadow-lg smooth-transition cursor-pointer">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Safe Shelters</h3>
                <p className="text-muted-foreground mb-4">
                  Find emergency accommodation and safe houses in your area
                </p>
                <Button variant="outline" className="w-full">
                  View Shelters
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </Card>

              <Card className="p-6 hover:shadow-lg smooth-transition cursor-pointer">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Legal Support</h3>
                <p className="text-muted-foreground mb-4">
                  Access free legal advice and protection orders
                </p>
                <Button variant="outline" className="w-full">
                  Legal Resources
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </Card>

              <Card className="p-6 hover:shadow-lg smooth-transition cursor-pointer">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Counseling Services</h3>
                <p className="text-muted-foreground mb-4">
                  Professional trauma counseling and therapy
                </p>
                <Button variant="outline" className="w-full">
                  Find Counselors
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </Card>
            </div>
          </section>

          {/* Guides and Resources */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Know Your Rights</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 hover:shadow-lg smooth-transition">
                <h3 className="text-xl font-semibold mb-3">How to Report Abuse</h3>
                <p className="text-muted-foreground mb-4">
                  Step-by-step guide on reporting domestic violence to SAPS and getting a protection order.
                </p>
                <Button variant="link" className="p-0">
                  Read Guide →
                </Button>
              </Card>

              <Card className="p-6 hover:shadow-lg smooth-transition">
                <h3 className="text-xl font-semibold mb-3">Your Legal Rights</h3>
                <p className="text-muted-foreground mb-4">
                  Understanding your rights under the Domestic Violence Act and how to protect yourself.
                </p>
                <Button variant="link" className="p-0">
                  Read Guide →
                </Button>
              </Card>

              <Card className="p-6 hover:shadow-lg smooth-transition">
                <h3 className="text-xl font-semibold mb-3">Safety Planning</h3>
                <p className="text-muted-foreground mb-4">
                  Create a personalized safety plan for you and your children in case of emergency.
                </p>
                <Button variant="link" className="p-0">
                  Read Guide →
                </Button>
              </Card>

              <Card className="p-6 hover:shadow-lg smooth-transition">
                <h3 className="text-xl font-semibold mb-3">Recovery Resources</h3>
                <p className="text-muted-foreground mb-4">
                  Mental health support, support groups, and healing resources for survivors.
                </p>
                <Button variant="link" className="p-0">
                  Read Guide →
                </Button>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
