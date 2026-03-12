"use client";

import { useState } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  MessageSquare,
  Send,
  Shield,
  CheckCircle2,
  Clock,
  User,
  Lock
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "counsellor";
  timestamp: string;
}

export default function CounsellingPage() {
  const [selectedCounsellor, setSelectedCounsellor] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const availableCounsellors = [
    {
      id: 1,
      name: "Counsellor Sarah",
      specialization: "Trauma & PTSD",
      available: true,
      sessions: 127,
      rating: 4.9,
    },
    {
      id: 2,
      name: "Counsellor Michael",
      specialization: "Family Violence",
      available: true,
      sessions: 94,
      rating: 4.8,
    },
    {
      id: 3,
      name: "Counsellor Thandi",
      specialization: "Emotional Support",
      available: false,
      sessions: 156,
      rating: 5.0,
    },
  ];

  const startChat = (counsellorId: number) => {
    setSelectedCounsellor(counsellorId);
    setMessages([
      {
        id: 1,
        text: "Hello, I'm here to support you. Everything we discuss is confidential and anonymous. How are you feeling today?",
        sender: "counsellor",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: message,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setMessage("");

    // Simulate counsellor typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const reply: Message = {
        id: messages.length + 2,
        text: "Thank you for sharing that with me. Your feelings are valid and you're not alone. Would you like to tell me more about what you're experiencing?",
        sender: "counsellor",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  const endChat = () => {
    setSelectedCounsellor(null);
    setMessages([]);
  };

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-background pb-8">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Anonymous Counselling</h1>
            <p className="text-muted-foreground text-lg">
              Connect with verified counsellors in a safe, private, and anonymous environment
            </p>
          </div>

          {selectedCounsellor ? (
            /* Chat Interface */
            <div className="grid grid-cols-1 gap-6">
              {/* Chat Header */}
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">
                        {availableCounsellors.find(c => c.id === selectedCounsellor)?.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        Active now
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" onClick={endChat}>
                    End Session
                  </Button>
                </div>
              </Card>

              {/* Chat Messages */}
              <Card className="p-6 h-[500px] flex flex-col">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                          msg.sender === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${
                          msg.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-muted rounded-2xl px-4 py-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={sendMessage} disabled={!message.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </Card>

              {/* Privacy Notice */}
              <Card className="p-4 bg-primary/5 border-primary/20">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold mb-1">Your Privacy is Protected</p>
                    <p className="text-muted-foreground">
                      This conversation is anonymous and encrypted. Messages auto-delete after 7 days.
                      You can export a transcript before the session ends.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          ) : (
            /* Counsellor Selection */
            <>
              {/* Privacy Banner */}
              <Card className="p-6 mb-8 bg-primary/5 border-primary/20">
                <div className="flex items-start gap-4">
                  <Shield className="w-8 h-8 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">100% Anonymous & Confidential</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        No personal information required
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        End-to-end encrypted conversations
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        Messages auto-delete after 7 days
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        All counsellors are NGO-verified professionals
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Available Counsellors */}
              <h2 className="text-2xl font-bold mb-6">Available Counsellors</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableCounsellors.map((counsellor) => (
                  <Card key={counsellor.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-primary" />
                      </div>
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                        counsellor.available
                          ? "bg-green-500/10 text-green-600"
                          : "bg-muted text-muted-foreground"
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${
                          counsellor.available ? "bg-green-500" : "bg-muted-foreground"
                        }`}></div>
                        {counsellor.available ? "Available" : "Busy"}
                      </div>
                    </div>

                    <h3 className="font-semibold text-lg mb-2">{counsellor.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{counsellor.specialization}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        {counsellor.sessions} sessions
                      </div>
                      <div className="flex items-center gap-1">
                        ⭐ {counsellor.rating}
                      </div>
                    </div>

                    <Button
                      className="w-full"
                      onClick={() => startChat(counsellor.id)}
                      disabled={!counsellor.available}
                    >
                      {counsellor.available ? "Start Chat" : "Not Available"}
                    </Button>
                  </Card>
                ))}
              </div>

              {/* How It Works */}
              <Card className="p-6 mt-8">
                <h3 className="text-xl font-semibold mb-6">How Anonymous Counselling Works</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">1. Choose a Counsellor</h4>
                    <p className="text-sm text-muted-foreground">
                      Select from available NGO-verified professionals based on their specialization
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageSquare className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">2. Chat Anonymously</h4>
                    <p className="text-sm text-muted-foreground">
                      Share your concerns in a safe space. No names, no judgment, complete privacy
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">3. Auto-Delete</h4>
                    <p className="text-sm text-muted-foreground">
                      Conversations are automatically deleted after 7 days for your protection
                    </p>
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </>
  );
}
