"use client";

import { useState, useEffect } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { AlertCircle } from "lucide-react";
import {
  User,
  Shield,
  Phone,
  MapPin,
  Bell,
  Lock,
  Save,
  Plus,
  Trash2,
  Search,
} from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { useUser } from "@clerk/nextjs";

// Types for custom metadata
interface EmergencyContact {
  id: number;
  name: string;
  phone: string;
}

interface Address {
  street: string;
  city: string;
  province: string;
  postalCode: string;
}

interface NearbyPoliceStation {
  name: string;
  address: string;
  distance: string; // e.g., "1.2 km"
}

export default function ProfilePage() {
  const { theme, setTheme } = useTheme();
  const { user, isLoaded, isSignedIn } = useUser();
  const { toast } = useToast();

  // Clerk-synced state (loaded from publicMetadata)
  const [displayName, setDisplayName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<Address>({
    street: "",
    city: "",
    province: "",
    postalCode: "",
  });
  const [preferredPoliceStation, setPreferredPoliceStation] = useState<string>("");
  const [nearbyStations, setNearbyStations] = useState<NearbyPoliceStation[]>([]);
  const [isFindingStations, setIsFindingStations] = useState(false);

  // App-specific state
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([]);
  const [privacySettings, setPrivacySettings] = useState({
    alwaysAnonymous: true,
    shareLocationWithPolice: true,
    communityNotifications: false,
  });

  // Load data from Clerk on mount
  useEffect(() => {
    if (isLoaded && isSignedIn && user) {
      setEmail(user.primaryEmailAddress?.emailAddress || "");
      setDisplayName(user.firstName || user.lastName ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : "");
      setPhone(user.publicMetadata.phone as string || "");

      // Load address and police from metadata
      const metadata = user.publicMetadata;
      setAddress({
        street: metadata.street as string || "",
        city: metadata.city as string || "",
        province: metadata.province as string || "",
        postalCode: metadata.postalCode as string || "",
      });
      setPreferredPoliceStation(metadata.preferredPoliceStation as string || "");

      // Load emergency contacts from metadata (array)
      const contacts = metadata.emergencyContacts as EmergencyContact[] || [];
      setEmergencyContacts(contacts);

      // Load privacy settings from publicMetadata (moved from private for client-side access)
      setPrivacySettings({
        alwaysAnonymous: metadata.alwaysAnonymous as boolean || true,
        shareLocationWithPolice: metadata.shareLocationWithPolice as boolean || true,
        communityNotifications: metadata.communityNotifications as boolean || false,
      });
    }
  }, [user, isLoaded, isSignedIn]);

  // Add emergency contact
  const addEmergencyContact = () => {
    setEmergencyContacts([
      ...emergencyContacts,
      { id: Date.now(), name: "", phone: "" },
    ]);
  };

  // Remove emergency contact
  const removeContact = (id: number) => {
    setEmergencyContacts(emergencyContacts.filter((c) => c.id !== id));
  };

  // Update emergency contact fields (on change)
  const updateContactField = (id: number, field: keyof EmergencyContact, value: string) => {
    setEmergencyContacts((prev) =>
      prev.map((contact) =>
        contact.id === id ? { ...contact, [field]: value } : contact
      )
    );
  };

  // Find nearby police stations (using Nominatim via /api/geocode)
  const findNearbyStations = async () => {
    if (!address.city || !address.province) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter your city and province first.",
      });
      return;
    }

    setIsFindingStations(true);
    try {
      const response = await fetch('/api/geocode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(address),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to fetch');
      }

      const { stations } = await response.json();
      setNearbyStations(stations);
      toast({
        title: "Success",
        description: `Found ${stations.length} nearby stations!`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : 'Failed to find stations. Check your address.',
      });
    } finally {
      setIsFindingStations(false);
    }
  };

  // Save all changes to Clerk metadata
  const saveChanges = async () => {
    if (!user) return;

    try {
      // Update profile basics (name)
      const [firstName, ...lastNameParts] = displayName.trim().split(" ");
      if (displayName !== `${user.firstName || ""} ${user.lastName || ""}`.trim()) {
        await user.updateUserProfile({
          firstName,
          lastName: lastNameParts.join(" "),
        });
      }

      // Update public metadata (all app data)
      await user.update({
        publicMetadata: {
          phone,
          street: address.street,
          city: address.city,
          province: address.province,
          postalCode: address.postalCode,
          preferredPoliceStation,
          emergencyContacts,
          alwaysAnonymous: privacySettings.alwaysAnonymous,
          shareLocationWithPolice: privacySettings.shareLocationWithPolice,
          communityNotifications: privacySettings.communityNotifications,
        },
      });

      toast({
        title: "Success",
        description: "Profile updated successfully!",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to save changes. Please try again.",
      });
      console.error(error);
    }
  };

  // Loading state
  if (!isLoaded || !isSignedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-background pb-8">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Profile & Settings</h1>
            <p className="text-muted-foreground text-lg">
              Manage your account, privacy, and emergency settings. Secured by Clerk.
            </p>
          </div>

          {/* Profile Information - Synced with Clerk */}
          <Card className="p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
              <User className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Personal Information</h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name (Optional)</Label>
                  <Input
                    id="displayName"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Leave blank to remain anonymous"
                  />
                  <p className="text-xs text-muted-foreground">
                    Only shown if you choose to post non-anonymously
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email (Primary)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    readOnly
                    className="bg-muted/50 cursor-not-allowed"
                  />
                  <p className="text-xs text-muted-foreground">
                    Managed by Clerk. Update via <a href="#" className="text-primary underline">Clerk dashboard</a>.
                  </p>
                </div>
              </div>

              {/* Address Details for Geolocation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input
                    id="street"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    placeholder="123 Main Street"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    placeholder="Johannesburg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="province">Province</Label>
                  <Select value={address.province} onValueChange={(value) => setAddress({ ...address, province: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select province..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Gauteng">Gauteng</SelectItem>
                      <SelectItem value="Western Cape">Western Cape</SelectItem>
                      <SelectItem value="KwaZulu-Natal">KwaZulu-Natal</SelectItem>
                      <SelectItem value="Eastern Cape">Eastern Cape</SelectItem>
                      <SelectItem value="Free State">Free State</SelectItem>
                      <SelectItem value="Limpopo">Limpopo</SelectItem>
                      <SelectItem value="Mpumalanga">Mpumalanga</SelectItem>
                      <SelectItem value="Northern Cape">Northern Cape</SelectItem>
                      <SelectItem value="North West">North West</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input
                    id="postalCode"
                    value={address.postalCode}
                    onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                    placeholder="2000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone (Optional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+27 82 123 4567"
                />
              </div>
            </div>
          </Card>

          {/* Preferred Police Station - Auto-suggest based on address */}
          <Card className="p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Preferred Police Station</h2>
            </div>

            <div className="space-y-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={findNearbyStations} 
                disabled={isFindingStations}
                className="flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                {isFindingStations ? "Searching..." : "Find Nearby Stations"}
              </Button>

              {nearbyStations.length > 0 && (
                <div className="space-y-2">
                  <Label>Select from nearby:</Label>
                  <Select value={preferredPoliceStation} onValueChange={setPreferredPoliceStation}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a station..." />
                    </SelectTrigger>
                    <SelectContent>
                      {nearbyStations.map((station) => (
                        <SelectItem key={station.name} value={station.name}>
                          {station.name} ({station.distance})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    {nearbyStations[0]?.address || ""} - Will receive panic alerts with location.
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Emergency Contacts - User-managed, stored in metadata */}
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">Emergency Contacts</h2>
              </div>
              <Button onClick={addEmergencyContact} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Contact
              </Button>
            </div>

            <div className="space-y-4">
              {emergencyContacts.map((contact) => (
                <div key={contact.id} className="flex gap-3 items-end">
                  <div className="flex-1 space-y-2">
                    <Label>Name</Label>
                    <Input
                      placeholder="Trusted Friend"
                      value={contact.name}
                      onChange={(e) => updateContactField(contact.id, "name", e.target.value)}
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label>Phone</Label>
                    <Input
                      placeholder="+27 82 123 4567"
                      value={contact.phone}
                      onChange={(e) => updateContactField(contact.id, "phone", e.target.value)}
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeContact(contact.id)}
                    className="mt-auto"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>

            {emergencyContacts.length === 0 && (
              <AlertCircle className="w-5 h-5 text-destructive mx-auto mt-4" />
            )}

            <p className="text-sm text-muted-foreground mt-4">
              These contacts will be notified when you activate the panic button. Add at least one for safety.
            </p>
          </Card>

          {/* Privacy & Notifications - Stored in publicMetadata */}
          <Card className="p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
              <Lock className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Privacy & Notifications</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <p className="font-medium">Always post anonymously</p>
                  <p className="text-sm text-muted-foreground">
                    Never show your name on community posts
                  </p>
                </div>
                <Checkbox
                  checked={privacySettings.alwaysAnonymous}
                  onCheckedChange={(checked) => setPrivacySettings({ ...privacySettings, alwaysAnonymous: !!checked })}
                />
              </div>

              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <p className="font-medium">Share location with police</p>
                  <p className="text-sm text-muted-foreground">
                    Allow exact GPS coordinates during panic alerts
                  </p>
                </div>
                <Checkbox
                  checked={privacySettings.shareLocationWithPolice}
                  onCheckedChange={(checked) => setPrivacySettings({ ...privacySettings, shareLocationWithPolice: !!checked })}
                />
              </div>

              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <p className="font-medium">Community notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Get notified of new posts and replies
                  </p>
                </div>
                <Checkbox
                  checked={privacySettings.communityNotifications}
                  onCheckedChange={(checked) => setPrivacySettings({ ...privacySettings, communityNotifications: !!checked })}
                />
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">
                    Switch between light and dark themes
                  </p>
                </div>
                <Checkbox
                  checked={theme === "dark"}
                  onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                />
              </div>
            </div>
          </Card>

          {/* Account Security - Links to Clerk */}
          <Card className="p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Account Security</h2>
            </div>

            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start" asChild>
                <a href="/clerk/user/password" target="_blank" rel="noopener noreferrer">
                  Change Password
                </a>
              </Button>

              <Button variant="outline" className="w-full justify-start" asChild>
                <a href="/clerk/user/tfa" target="_blank" rel="noopener noreferrer">
                  Two-Factor Authentication
                </a>
              </Button>

              <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive" asChild>
                <a href="/clerk/user/delete" target="_blank" rel="noopener noreferrer">
                  Delete Account
                </a>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              These actions are managed securely by Clerk. Your data is protected.
            </p>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end gap-4">
            <Button variant="outline" size="lg">
              Cancel
            </Button>
            <Button size="lg" onClick={saveChanges}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <Toaster />
    </>
  );
}