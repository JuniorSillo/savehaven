"use client";

import { useState } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Shield, Heart, MessageSquare, Send, Image as ImageIcon } from "lucide-react";

interface Post {
  id: number;
  author: string;
  content: string;
  likes: number;
  comments: number;
  timestamp: string;
  isAnonymous: boolean;
}

export default function CommunityPage() {
  const [newPost, setNewPost] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(true);

  // Mock posts
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: "Anonymous Survivor",
      content: "It's been 6 months since I left. Every day gets a little easier. To anyone reading this: you are stronger than you know. This community has been my lifeline.",
      likes: 24,
      comments: 8,
      timestamp: "2 hours ago",
      isAnonymous: true,
    },
    {
      id: 2,
      author: "Hope24",
      content: "Just got my first job after escaping. Thank you to this community for all the support and resources. I never thought I'd get here, but I did. You can too.",
      likes: 42,
      comments: 12,
      timestamp: "5 hours ago",
      isAnonymous: false,
    },
    {
      id: 3,
      author: "Anonymous Survivor",
      content: "To anyone who needs to hear this: leaving is not weakness. Staying safe is not selfish. You deserve peace, respect, and love.",
      likes: 67,
      comments: 15,
      timestamp: "1 day ago",
      isAnonymous: true,
    },
    {
      id: 4,
      author: "Courage_SA",
      content: "Found a great therapist through the resources page. Finally working through everything. Healing is not linear, but it's possible.",
      likes: 31,
      comments: 6,
      timestamp: "2 days ago",
      isAnonymous: false,
    },
  ]);

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;

    const post: Post = {
      id: Date.now(),
      author: isAnonymous ? "Anonymous Survivor" : "You",
      content: newPost,
      likes: 0,
      comments: 0,
      timestamp: "Just now",
      isAnonymous,
    };

    setPosts([post, ...posts]);
    setNewPost("");
  };

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-background pb-24 md:pb-8">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Voices of Courage</h1>
            <p className="text-muted-foreground text-lg">
              Share your story, find support, and inspire others. You're not alone.
            </p>
          </div>

          {/* Create Post Card */}
          <Card className="p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Share Your Story</h2>

            <div className="space-y-4">
              <Textarea
                placeholder="What's on your mind? Your words can help someone else today..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="min-h-32 resize-none"
              />

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-sm">Post anonymously</span>
                  </label>

                  <Button variant="ghost" size="sm">
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Add Image
                  </Button>
                </div>

                <Button onClick={handlePostSubmit} disabled={!newPost.trim()}>
                  <Send className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </Card>

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map((post) => (
              <Card key={post.id} className="p-6 hover:shadow-lg smooth-transition">
                <div className="space-y-4">
                  {/* Post Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Shield className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{post.author}</p>
                        <p className="text-sm text-muted-foreground">{post.timestamp}</p>
                      </div>
                    </div>

                    {post.isAnonymous && (
                      <span className="text-xs bg-muted px-2 py-1 rounded">Anonymous</span>
                    )}
                  </div>

                  {/* Post Content */}
                  <p className="text-foreground leading-relaxed">{post.content}</p>

                  {/* Post Actions */}
                  <div className="flex items-center gap-6 pt-2 border-t">
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary smooth-transition py-2">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.likes}</span>
                    </button>

                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary smooth-transition py-2">
                      <MessageSquare className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-8 text-center">
            <Button variant="outline" size="lg">
              Load More Stories
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
