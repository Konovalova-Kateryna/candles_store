import { Instagram, Facebook, MessageCircle } from "lucide-react";

export  function Footer() {
  const productLinks = [
    { name: "Ароматизовані свічки", href: "#" },
    { name: "Подарункові набори", href: "#" },
    { name: "Сезонні колекції", href: "#" },
    { name: "Індивідуальні замовлення", href: "#" }
  ];

  const infoLinks = [
    { name: "Про нас", href: "#about" },
    { name: "Доставка та оплата", href: "#" },
    { name: "Догляд за свічками", href: "#" },
    { name: "Відгуки", href: "#" }
  ];

  const socialLinks = [
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
    { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
    { icon: <MessageCircle className="w-5 h-5" />, href: "#", label: "Telegram" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brown text-pink1 py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4" data-testid="footer-brand">
            <h3 className="font-display text-2xl font-bold">Зроби Себе Сама</h3>
            <p className="text-cream-light">
              Ароматизовані свічки ручної роботи, що створюють затишок у вашому домі.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="text-cream-light hover:text-peach-soft transition-colors duration-300"
                  data-testid={`footer-social-${index}`}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4" data-testid="footer-products">
            <h4 className="font-semibold text-lg">Продукція</h4>
            <ul className="space-y-2 text-cream-light">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="hover:text-peach-soft transition-colors duration-300"
                    data-testid={`footer-product-link-${index}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4" data-testid="footer-info">
            <h4 className="font-semibold text-lg">Інформація</h4>
            <ul className="space-y-2 text-cream-light">
              {infoLinks.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('#') ? (
                    <button 
                      onClick={() => scrollToSection(link.href)}
                      className="hover:text-peach-soft transition-colors duration-300 text-left"
                      data-testid={`footer-info-link-${index}`}
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a 
                      href={link.href} 
                      className="hover:text-peach-soft transition-colors duration-300"
                      data-testid={`footer-info-link-${index}`}
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>


          <div className="space-y-4" data-testid="footer-contact">
            <h4 className="font-semibold text-lg">Контакти</h4>
            <ul className="space-y-2 text-cream-light">
              <li className="flex items-center space-x-2" data-testid="footer-address">
                <span>📍</span>
                <span>Київ, Україна</span>
              </li>
              <li className="flex items-center space-x-2" data-testid="footer-phone">
                <span>📞</span>
                <span>+380 67 123 45 67</span>
              </li>
              <li className="flex items-center space-x-2" data-testid="footer-email">
                <span>✉️</span>
                <span>info@zrobysesesama.ua</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brown-light pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-cream-light" data-testid="footer-copyright">
              &copy; 2024 Зроби Себе Сама. Всі права захищені.
            </p>
            <div className="flex space-x-6 text-cream-light">
              <a 
                href="#" 
                className="hover:text-peach-soft transition-colors duration-300"
                data-testid="footer-privacy"
              >
                Політика конфіденційності
              </a>
              <a 
                href="#" 
                className="hover:text-peach-soft transition-colors duration-300"
                data-testid="footer-terms"
              >
                Умови використання
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
