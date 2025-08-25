import { Leaf, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";

export  function AboutSection() {
const {t}= useTranslation();

  return (
    <section id="about" className="py-20 bg-pink3" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-inter">
        <div className="grid grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="font-playfair text-5xl font-bold text-brown5" data-testid="about-title">
              {t("about.title1")} "{t("about.title2")}"
            </h2>
            <p className="text-lg text-brown leading-relaxed" data-testid="about-description-1">
              {t("about.description1")}              
            </p>
            <p className="text-lg text-brown leading-relaxed" data-testid="about-description-2">
               {t("about.description2")}
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 bg-white rounded-2xl" data-testid="feature-natural">
                <Leaf className="mx-auto text-pink5 mb-3 w-8 h-8" />
                <h4 className="font-playfair font-semibold text-base text-brown5 mb-2">{t("about.feature-natural-title")}</h4>
                <p className="text-sm text-brown font-inter">{t("about.feature-natural-desc")}</p>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl" data-testid="feature-handmade">
                <Heart className="mx-auto text-pink5 mb-3 w-8 h-8" />
                <h4 className="font-playfair font-semibold text-base text-brown5 mb-2">{t("about.feature-handmade-title")}</h4>
                <p className="text-sm text-brown font-inter">{t("about.feature-handmade-desc")}</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="about.png" 
              alt={t("about.img-alt")}
              className="rounded-3xl shadow-2xl w-full h-auto"
              data-testid="about-image"
            />
            <div className="absolute top-6 left-6 bg-white p-4 rounded-2xl shadow-lg text-center" data-testid="production-time">
              
                <div className="text-2xl font-playfair font-bold text-brown5">{t("about.production-time-title")}</div>
                <div className="text-sm text-brown">{t("about.production-time-desc")}</div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
