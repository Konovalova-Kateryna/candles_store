import { useQuery } from "@tanstack/react-query";
import { Product } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/useCart";
import { Link } from "wouter";

export default function FeaturedProducts() {
  const { data: products, isLoading, error } = useQuery<Product[]>({
    queryKey: ['/api/products/featured']
  });
  
  const { addItem } = useCart();

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product.id,
      product: {
        id: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        inStock: product.inStock,
      },
      quantity: 1,
    });
  };

  if (error) {
    return (
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-brown-light">Помилка завантаження продуктів. Спробуйте пізніше.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="catalog" className="py-20 bg-off-white" data-testid="featured-products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-brown-warm mb-4" data-testid="section-title">
            Популярні свічки
          </h2>
          <p className="text-xl text-brown-light max-w-2xl mx-auto" data-testid="section-description">
            Відкрийте для себе наші найулюбленіші аромати, що створюють незабутню атмосферу
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="bg-cream-warm rounded-3xl overflow-hidden shadow-lg" data-testid={`product-skeleton-${index}`}>
                <Skeleton className="w-full h-64" />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                  <Skeleton className="h-4 w-full mb-4" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-10 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            products?.map((product) => (
              <Card 
                key={product.id} 
                className="bg-cream-warm rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                data-testid={`product-card-${product.id}`}
              >
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-64 object-cover"
                  data-testid={`product-image-${product.id}`}
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display text-xl font-semibold text-brown-warm" data-testid={`product-name-${product.id}`}>
                      {product.name}
                    </h3>
                    {product.featured && (
                      <Badge className="bg-rose-warm text-white" data-testid={`product-badge-${product.id}`}>
                        Хіт
                      </Badge>
                    )}
                  </div>
                  <p className="text-brown-light mb-4" data-testid={`product-description-${product.id}`}>
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-brown-warm" data-testid={`product-price-${product.id}`}>
                      {(product.price / 100).toFixed(0)} ₴
                    </div>
                    <Button 
                      onClick={() => handleAddToCart(product)}
                      className="bg-rose-warm hover:bg-rose-light text-white px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300"
                      data-testid={`button-order-${product.id}`}
                    >
                      Додати в кошик
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <div className="text-center mt-12">
          <Link href="/catalog">
            <Button 
              variant="outline"
              className="bg-transparent border-2 border-rose-warm text-rose-warm hover:bg-rose-warm hover:text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300"
              data-testid="button-view-all"
            >
              Переглянути всі свічки
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
