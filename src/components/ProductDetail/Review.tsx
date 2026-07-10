import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const Reviews = ({ reviews }) => {
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-4">
        {reviews?.map((review, index) => (
          <CarouselItem
            key={index}
            className="pl-4 basis-full md:basis-1/2 lg:basis-1/3"
          >
            <Card
              className="
                h-full min-h-[230px]
                rounded-2xl
                border
                border-border/60
                bg-gradient-to-br
                from-background
                to-muted/30
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
              "
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border shadow-sm">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {review.reviewerName
                        ?.split(" ")
                        .map((name) => name[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <h4 className="font-semibold text-base">
                      {review.reviewerName}
                    </h4>

                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(review.date).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                  <div className="mt-5 flex items-center gap-2">
                  <div className="flex gap-0.5 rounded-full bg-warning/10 px-3 py-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? "fill-warning text-warning"
                            : "text-muted-foreground/40"
                        }`}
                      />
                    ))}
                  </div>

                  <span className="text-sm font-medium text-muted-foreground">
                    {review.rating}.0
                  </span>
                </div>

                <div className="mt-5 rounded-xl bg-muted/50 p-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    “{review.comment}”
                  </p>
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="-left-4" />
      <CarouselNext className="-right-4" />
    </Carousel>
  );
};

export default Reviews;