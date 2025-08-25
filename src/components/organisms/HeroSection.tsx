
import { useTranslation } from 'react-i18next';
import { ButtonComponent } from '../atoms/button';

export function HeroSection() {
  const {t}=useTranslation()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

 

  return (
    <section
      className="relative bg-gradient-to-r from-pink1 to-pink2 py-20"
      data-testid="hero-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-left">
            <div className="space-y-4">
              <h1
                className="font-playfair text-6xl font-bold text-brown5 leading-tight"
                data-testid="hero-title"
              >
                {t(`hero.title1`)}<span className="text-pink5">{" "}{t("hero.title-span")}</span>{" "}{t(`hero.title2`)} 
              </h1>
              <p
                className="text-xl text-brown font-inter"
                data-testid="hero-description"
              >
                {t("hero.description")}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <ButtonComponent
                // onClick={() => scrollToSection('catalog')}
                onClick={() => console.log('Go to catalog')}

                className="transform hover:scale-105"
                data-testid="button-catalog"
              >
                {t("hero.btn-catalog")}
              </ButtonComponent>
              <ButtonComponent
               backgroundColor='transparent'
               borderColor='#EE9BA2'
                textColor='#EE9BA2'
                onClick={() => scrollToSection('about')}
                className="border-2 border-rose-warm text-rose-warm hover:bg-rose-warm hover:text-white "
                data-testid="button-learn-more"
              >
                {t("hero.btn-learn-more")}
              </ButtonComponent>
            </div>
            <div className="flex items-center space-x-8 pt-8 font-playfair">
              <div className="text-center" data-testid="stat-scents">
                <div className="text-3xl font-bold text-brown5">
                  100+
                </div>
                <div className="text-sm text-brown font-inter">
                  {t("hero.stat-scents")}
                </div>
              </div>
              <div className="text-center" data-testid="stat-clients">
                <div className="text-3xl font-bold text-brown5">
                  500+
                </div>
                <div className="text-sm text-brown font-inter">
                   {t("hero.stat-clients")}
                </div>
              </div>
              <div className="text-center" data-testid="stat-experience">
                <div className="text-3xl font-bold text-brown5">
                  3
                </div>
                <div className="text-sm text-brown font-inter"> {t("hero.stat-experience")}</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="hero_candles.png"
              alt={t("hero.img-alt")}
              className="rounded-3xl shadow-2xl w-full h-auto"
              data-testid="hero-image"
            />
            <div
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl"
              data-testid="rating-badge"
            >
              <div className="flex items-center space-x-3">
                <div className="text-yellow-400 text-xl">⭐️</div>
                <div>
                  <div className="font-semibold text-brown-warm">4.9/5</div>
                  <div className="text-sm text-brown-light">
                    {t("hero.rating")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
