export function GallerySection() {
  const galleryImages = [
    {
      url: "/attached_assets/generated_images/Lavender_scented_candles_89d78565.png",
      alt: "Свічки в інтер'єрі"
    },
    {
      url: "/attached_assets/generated_images/Candles_in_home_interior_f1d88da9.png",
      alt: "Релаксаційна атмосфера"
    },
    {
      url: "/attached_assets/generated_images/Romantic_candle_dinner_cffcb160.png",
      alt: "Святкове оформлення"
    },
    {
      url: "/attached_assets/generated_images/Candle_making_process_e92aa92a.png",
      alt: "Процес створення"
    },
    {
      url: "/attached_assets/generated_images/Ocean_breeze_candles_e7552581.png",
      alt: "Подарункове оформлення"
    },
    {
      url: "/attached_assets/generated_images/Forest_berry_candles_af62342b.png",
      alt: "Сезонна колекція"
    }
  ];

  return (
    <section className="py-20 bg-cream-light" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-brown-warm mb-4" data-testid="gallery-title">
            Галерея наших робіт
          </h2>
          <p className="text-xl text-brown-light max-w-2xl mx-auto" data-testid="gallery-description">
            Подивіться на красу наших свічок у різних інтер'єрах
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <img 
              key={index}
              src={image.url} 
              alt={image.alt} 
              className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full h-80 object-cover cursor-pointer transform hover:scale-105 transition-transform duration-300"
              data-testid={`gallery-image-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
