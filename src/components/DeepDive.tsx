"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  DollarSign,
  Users,
  Star,
  Eye,
  BarChart3,
  Activity,
} from "lucide-react";
import MetricCard, { MetricCardProps } from "./analytics/MetricCard";
import OccupancyRate, { OccupancyData } from "./analytics/OccupancyRate";
import RatingBreakdown, { RatingCategory } from "./analytics/RatingBreakdown";

export interface DeepDiveData {
  metrics?: {
    revenue: MetricCardProps;
    bookings: MetricCardProps;
    rating: MetricCardProps;
    pageViews: MetricCardProps;
  };
  occupancy?: OccupancyData[];
  ratings?: RatingCategory[];
}

interface DeepDiveProps {
  title?: string;
  propertyId?: string;
  data?: DeepDiveData;
}

const defaultData: DeepDiveData = {
  metrics: {
    revenue: {
      title: "Total Revenue",
      value: "$45,280",
      icon: DollarSign,
      iconBgColor: "bg-rose-100",
      iconColor: "text-rose-600",
      trend: { value: "+12.5%", direction: "up" },
    },
    bookings: {
      title: "Total Bookings",
      value: "342",
      icon: Users,
      iconBgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      trend: { value: "+8.3%", direction: "up" },
    },
    rating: {
      title: "Average Rating",
      value: "4.95",
      icon: Star,
      iconBgColor: "bg-amber-100",
      iconColor: "text-amber-600",
      trend: { value: "+0.2", direction: "up" },
    },
    pageViews: {
      title: "Page Views",
      value: "12,450",
      icon: Eye,
      iconBgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      trend: { value: "-3.1%", direction: "down" },
    },
  },
  occupancy: [
    { label: "Current Month", percentage: 87 },
    { label: "Last Month", percentage: 92 },
    { label: "Year Average", percentage: 78 },
  ],
  ratings: [
    { category: "Cleanliness", score: 4.9 },
    { category: "Communication", score: 5.0 },
    { category: "Check-in", score: 4.8 },
    { category: "Accuracy", score: 4.9 },
    { category: "Location", score: 4.7 },
    { category: "Value", score: 4.6 },
  ],
};

export default function DeepDive({
  title = "Property Performance Deep Dive",
  propertyId = "luxury-villa-001",
  data = defaultData,
}: DeepDiveProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const metrics = data.metrics || defaultData.metrics!;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600">Comprehensive analytics and insights</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="performance">
              <Activity className="h-4 w-4 mr-2" />
              Performance
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard {...metrics.revenue} />
              <MetricCard {...metrics.bookings} />
              <MetricCard {...metrics.rating} />
              <MetricCard {...metrics.pageViews} />
            </div>

            <OccupancyRate data={data.occupancy} />
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <RatingBreakdown ratings={data.ratings} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}