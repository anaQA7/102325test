"use client";

import { useState } from "react";
import { Calendar, MapPin, Users, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { format } from "date-fns";

export default function HeroSearch() {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(1);

  return (
    <div className="relative w-full bg-gradient-to-b from-gray-50 to-white py-16 px-6">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold text-center mb-8 text-gray-900">
          Find your next stay
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12">
          Search deals on hotels, homes, and much more...
        </p>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-2xl p-4 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Location */}
            <div className="flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors">
              <MapPin className="h-5 w-5 text-gray-400" />
              <div className="flex-1">
                <label className="text-xs font-semibold text-gray-900 block">Where</label>
                <Input
                  placeholder="Search destinations"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="border-0 p-0 h-6 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
            </div>

            {/* Check In */}
            <Popover>
              <PopoverTrigger asChild>
                <div className="flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div className="flex-1">
                    <label className="text-xs font-semibold text-gray-900 block">Check in</label>
                    <span className="text-sm text-gray-600">
                      {checkIn ? format(checkIn, "MMM dd") : "Add dates"}
                    </span>
                  </div>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={checkIn}
                  onSelect={setCheckIn}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {/* Check Out */}
            <Popover>
              <PopoverTrigger asChild>
                <div className="flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div className="flex-1">
                    <label className="text-xs font-semibold text-gray-900 block">Check out</label>
                    <span className="text-sm text-gray-600">
                      {checkOut ? format(checkOut, "MMM dd") : "Add dates"}
                    </span>
                  </div>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={checkOut}
                  onSelect={setCheckOut}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {/* Guests */}
            <div className="flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors">
              <Users className="h-5 w-5 text-gray-400" />
              <div className="flex-1">
                <label className="text-xs font-semibold text-gray-900 block">Who</label>
                <Input
                  type="number"
                  min="1"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                  className="border-0 p-0 h-6 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Add guests"
                />
              </div>
            </div>
          </div>

          {/* Search Button */}
          <div className="mt-4 flex justify-end">
            <Button className="bg-rose-500 hover:bg-rose-600 text-white rounded-xl px-8 py-6 text-base font-semibold shadow-lg">
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}