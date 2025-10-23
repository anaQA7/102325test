"use client";

import { useState } from "react";
import { Star, Shield, MapPin, Calendar, Heart, Home, MessageSquare, Settings, Edit } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface UserProfileProps {
  name?: string;
  location?: string;
  joinedDate?: string;
  isSuperhost?: boolean;
  rating?: number;
  reviews?: number;
  verified?: boolean;
  bio?: string;
  avatarUrl?: string;
}

export default function UserProfile({
  name = "Sarah Johnson",
  location = "Los Angeles, California",
  joinedDate = "January 2020",
  isSuperhost = true,
  rating = 4.95,
  reviews = 128,
  verified = true,
  bio = "I love traveling and meeting new people from around the world. As a host, I strive to provide the best experience for my guests. When I'm not hosting, you can find me exploring new destinations or trying out local cuisines.",
  avatarUrl = "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
}: UserProfileProps) {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar */}
            <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
              <AvatarImage src={avatarUrl} alt={name} />
              <AvatarFallback className="text-3xl">{name.charAt(0)}</AvatarFallback>
            </Avatar>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{name}</h1>
                  <div className="flex flex-wrap items-center gap-3 text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">Joined {joinedDate}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {isSuperhost && (
                  <Badge className="bg-rose-500 text-white">
                    <Shield className="h-3 w-3 mr-1" />
                    Superhost
                  </Badge>
                )}
                {verified && (
                  <Badge variant="secondary">
                    <Shield className="h-3 w-3 mr-1" />
                    Identity Verified
                  </Badge>
                )}
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-gray-900 text-gray-900" />
                  <span className="font-semibold">{rating}</span>
                  <span className="text-gray-600">({reviews} reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="listings">Listings</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          {/* About Tab */}
          <TabsContent value="about" className="space-y-6">
            <Card className="p-6 bg-white">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About {name.split(" ")[0]}</h2>
              <p className="text-gray-600 leading-relaxed">{bio}</p>
            </Card>

            <Card className="p-6 bg-white">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Confirmed Information</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-600">
                  <Shield className="h-5 w-5" />
                  <span>Identity verified</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <MessageSquare className="h-5 w-5" />
                  <span>Email address</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <MessageSquare className="h-5 w-5" />
                  <span>Phone number</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Listings Tab */}
          <TabsContent value="listings">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden bg-white">
                  <img
                    src={`https://images.unsplash.com/photo-${1613490493576 + i * 1000}?w=800&q=80`}
                    alt={`Property ${i}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">Luxury Villa {i}</h3>
                    <p className="text-sm text-gray-600 mb-2">{location}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-gray-900 text-gray-900" />
                        <span className="text-sm font-semibold">{rating}</span>
                      </div>
                      <span className="font-semibold text-gray-900">$450/night</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Star className="h-6 w-6 fill-gray-900 text-gray-900" />
                  <span className="text-2xl font-bold">{rating}</span>
                </div>
                <span className="text-gray-600">· {reviews} reviews</span>
              </div>

              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="p-6 bg-white">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${i}`} />
                      <AvatarFallback>U{i}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-gray-900">Guest {i}</h4>
                          <p className="text-sm text-gray-600">December 2023</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className="h-4 w-4 fill-gray-900 text-gray-900" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600">
                        Amazing stay! The property was exactly as described and {name.split(" ")[0]} was a wonderful host. 
                        Would definitely recommend and stay again.
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
