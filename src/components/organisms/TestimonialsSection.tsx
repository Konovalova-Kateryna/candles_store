import { useQuery } from "@tanstack/react-query";
import { Testimonial } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Star } from "lucide-react";

export default function TestimonialsSection() {
  const { data: testimonials, isLoading, error } = useQuery<Testimonial[]>({
    queryKey: ['/api/testimonials']
  });

  if (error) {
    return (
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-brown-light">Помилка завантаження відгуків. Спробуйте пізніше.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-off-white" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-brown-warm mb-4" data-testid="testimonials-title">
            Відгуки наших клієнтів
          </h2>
          <p className="text-xl text-brown-light max-w-2xl mx-auto" data-testid="testimonials-description">
            Дізнайтеся, що говорять люди про наші свічки
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="bg-cream-warm p-8 rounded-3xl shadow-lg" data-testid={`testimonial-skeleton-${index}`}>
                <div className="flex items-center space-x-1 mb-4">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Skeleton key={starIndex} className="w-4 h-4" />
                  ))}
                </div>
                <Skeleton className="h-20 w-full mb-6" />
                <div className="flex items-center space-x-3">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div>
                    <Skeleton className="h-4 w-24 mb-1" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
              </Card>
            ))
          ) : (
            testimonials?.map((testimonial) => (
              <Card 
                key={testimonial.id} 
                className="bg-cream-warm p-8 rounded-3xl shadow-lg"
                data-testid={`testimonial-card-${testimonial.id}`}
              >
                <div className="flex items-center space-x-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-brown-light mb-6 italic" data-testid={`testimonial-review-${testimonial.id}`}>
                  "{testimonial.review}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-rose-warm rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold" data-testid={`testimonial-initials-${testimonial.id}`}>
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-brown-warm" data-testid={`testimonial-name-${testimonial.id}`}>
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-brown-light" data-testid={`testimonial-location-${testimonial.id}`}>
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
