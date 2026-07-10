import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CategoryBar from "./CategoryBar";
import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";
import image3 from "../../assets/image3.png";
import type { Category } from "@/src/Types/types";

type HeroSectionProps = {
  categories: Category[];
};

export default function HeroSection({ categories }: HeroSectionProps) {
  const navigate = useNavigate();
  const images = [image1, image2, image3];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="container py-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-6 xl:gap-10">
        <div className="hidden lg:block">
          <CategoryBar
            categories={categories}
            onSelect={(cat) => navigate(`/category/${cat.slug}`)}
          />
        </div>
        <div className="min-w-0">
          <div className="relative mx-2 w-full overflow-hidden rounded-2xl aspect-[16/9] lg:aspect-[21/9]">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Hero ${index + 1}`}
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ${
                  currentImage === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
