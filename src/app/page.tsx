import Banner from "@/components/Banner";
import Header from "@/components/Header";
import PopularCategories from "@/components/popular-categories";
import Search from "@/components/Search";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import SpecialToday from "@/components/Special-today";
import Events from "@/components/Events";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-black via-yellow-950/60 to-gray-900">
      <div className="container mx-auto">
        <div>
          <Header />
        </div>

        <div>
          <Search />
        </div>

        <div>
          <Banner />
        </div>

        <div>
          <PopularCategories />
        </div>

        <div>
          <SpecialToday />
        </div>

        <div>
          <Events />
        </div>

        <div>
          <Footer />
        </div>
      </div>
    </div>
  );
}
