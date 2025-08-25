import { Route, Routes, useNavigate, useParams } from 'react-router-dom';
import './App.css';
import HomePage from './components/pages/HomePage';
import { CatalogPage } from './components/pages/CatalogPage';
import { NotFoundPage } from './components/pages/NotFoundPage';
import { CartPage } from './components/pages/CartPage';
import { SharedLayout } from './components/molecules/SharedLayout';
import { useTranslation } from 'react-i18next';
import { Suspense, useEffect } from 'react';

function App() {
  const { lang } = useParams<{ lang: string }>();
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!lang) {
      navigate(`/${i18n.language}`, { replace: true }); //redirect to current language if no lang in url
    } else if(lang !== i18n.language) {
      i18n.changeLanguage(lang); //change language in url
    }
  }, [lang, i18n.language]);

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/:lang" element={<SharedLayout />}>
            <Route index element={<HomePage />} />
            <Route path="collections" element={<CatalogPage />} />
            <Route path="account" element={<div>Account Page</div>} />
            <Route path="cart" element={<CartPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
