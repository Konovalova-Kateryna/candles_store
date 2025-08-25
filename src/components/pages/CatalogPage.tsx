import { useEffect, useState } from 'react';
import { getProducts } from '../../services/api';
import { useTranslation } from 'react-i18next';

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  images: string[];
};



export const CatalogPage = () => {
  const [productList, setProductList] = useState([] as Product[]);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchProductList = async () => {
      try {
        const data = await getProducts();
        setProductList(data.products);
       
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProductList();
  }, []);

  return (
    <>
      <div>
        {t('catalog.title')}
        <ul>
          {productList.map((prod) => (
            <li key={prod.id}>
              <p>{prod.name} - {prod.price}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
