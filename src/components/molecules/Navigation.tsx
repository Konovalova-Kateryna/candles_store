import { useState } from 'react';
// import { Link } from "wouter";
import { Menu, X, ShoppingCart, User } from 'lucide-react';
// import Logo from "./Logo";
// import { useCart } from "@/hooks/useCart";
// import { ButtonComponent } from '../atoms/button';
import { LanguageSwitcher } from '../atoms/LanguageSwitcher';
import { NavLink, useParams } from 'react-router-dom';

const totalItems = 3; // Replace with actual cart item count from useCart hook

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // const { totalItems } = useCart();

  const { lang } = useParams<{ lang: string }>();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav
      className="bg-pink3 shadow-sm sticky top-0 z-50 font-inter"
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">{/* <Logo size="sm" /> */}</div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                onClick={() => scrollToSection('catalog')}
                className="text-brown-warm hover:text-rose-warm transition-colors duration-300 px-3 py-2 text-sm font-medium"
                data-testid="nav-catalog"
              >
                Каталог
              </a>
              <a
                onClick={() => scrollToSection('about')}
                className="text-brown-warm hover:text-rose-warm transition-colors duration-300 px-3 py-2 text-sm font-medium"
                data-testid="nav-about"
              >
                Про нас
              </a>
              <a
                onClick={() => scrollToSection('process')}
                className="text-brown-warm hover:text-rose-warm transition-colors duration-300 px-3 py-2 text-sm font-medium"
                data-testid="nav-process"
              >
                Процес
              </a>
              <a
                onClick={() => scrollToSection('contact')}
                className="text-brown-warm hover:text-rose-warm transition-colors duration-300 px-3 py-2 text-sm font-medium"
                data-testid="nav-contact"
              >
                Контакти
              </a>
              <NavLink
                to={`/${lang}/collections`}
                className="text-brown-warm hover:text-rose-warm"
                data-testid="nav-collections"
              >
                Колекції
              </NavLink>
            </div>
          </div>

          <LanguageSwitcher />

          <div className="flex items-center space-x-4">
            <NavLink
              to={`/${lang}/account`}
              className="text-brown-warm hover:text-rose-warm"
              data-testid="nav-account"
            >
              <User className="w-5 h-5" />
            </NavLink>
            <NavLink
              to={`/${lang}/cart`}
              className="flex gap-1 text-brown hover:text-rose-warm"
              data-testid="nav-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span
                  className=" text-sm rounded-full bg-pink5 h-5 w-5 flex items-center justify-center"
                  data-testid="cart-count"
                >
                  {totalItems}
                </span>
              )}
            </NavLink>
          </div>

          <div className="md:hidden">
            <a
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-brown-warm hover:text-rose-warm"
              data-testid="mobile-menu-button"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </a>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-cream-warm border-t border-cream-light">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              onClick={() => scrollToSection('catalog')}
              className="text-brown hover:text-pink5 block px-3 py-2 text-base font-medium w-full text-left"
              data-testid="mobile-nav-catalog"
            >
              Каталог
            </a>
            <a
              onClick={() => scrollToSection('about')}
              className="text-brown-warm hover:text-rose-warm block px-3 py-2 text-base font-medium w-full text-left"
              data-testid="mobile-nav-about"
            >
              Про нас
            </a>
            <a
              onClick={() => scrollToSection('process')}
              className="text-brown-warm hover:text-rose-warm block px-3 py-2 text-base font-medium w-full text-left"
              data-testid="mobile-nav-process"
            >
              Процес
            </a>
            <a
              onClick={() => scrollToSection('contact')}
              className="text-brown-warm hover:text-rose-warm block px-3 py-2 text-base font-medium w-full text-left"
              data-testid="mobile-nav-contact"
            >
              Контакти
            </a>
            <a href="/collections">
              <a
                className="text-brown-warm hover:text-rose-warm block px-3 py-2 text-base font-medium w-full text-left"
                data-testid="mobile-nav-collections"
                onClick={() => setIsMenuOpen(false)}
              >
                Колекції
              </a>
            </a>
            <a href="/cart">
              <a
                className="text-brown-warm hover:text-rose-warm block px-3 py-2 text-base font-medium w-full text-left"
                data-testid="mobile-nav-cart"
                onClick={() => setIsMenuOpen(false)}
              >
                Кошик ({totalItems})
              </a>
            </a>
            <a href="/account">
              <a
                className="text-brown-warm hover:text-rose-warm block px-3 py-2 text-base font-medium w-full text-left"
                data-testid="mobile-nav-account"
                onClick={() => setIsMenuOpen(false)}
              >
                Акаунт
              </a>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
