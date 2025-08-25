import { useTranslation } from 'react-i18next';
import { Switch } from 'antd';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const { lang } = useParams<{ lang: string }>();
  const location = useLocation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);

        // change URL
    const newPath = location.pathname.replace(`/${lang}`, `/${lng}`);
    console.log("newPath",newPath);
    navigate(newPath);

    // const restPath=location.pathname.replace(/^\/[^/]+/,"");
    // console.log(restPath)
    // navigate(`/${lng}/${restPath}`, { replace: true });
  };

  return (
    <Switch
      checkedChildren="EN"
      unCheckedChildren="UA"
      defaultChecked
      onChange={(checked) => {
        changeLanguage(checked ? "ua" :"en");
      }}

      style={{backgroundColor:"#EE9BA2"}}
    >
      
    </Switch>
  );
};
