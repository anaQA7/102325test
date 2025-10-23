import Header from "@/components/Header";
import HeroSearch from "@/components/HeroSearch";
import CategoryFilters from "@/components/CategoryFilters";
import PropertyGrid from "@/components/PropertyGrid";

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSearch />
      <CategoryFilters />
      <PropertyGrid />
    </div>
  );
}