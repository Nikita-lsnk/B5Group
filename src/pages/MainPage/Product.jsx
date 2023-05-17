import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import Container from "../../components/container/Container";
import ProductItem from "../../components/productItems/ProductItem";
import ServicesItem from "../../components/servicesItems/ServicesItem";
import backgroundProduct1 from "../../image/product/backgroundProduct1.jpg";
import backgroundProduct2 from "../../image/product/backgroundProduct2.jpg";
import backgroundService1 from "../../image/product/backgroundServices1.jpg";
import backgroundService2 from "../../image/product/backgroundServices2.jpg";
import backgroundService3 from "../../image/product/backgroundServices3.jpg";
import backgroundService4 from "../../image/product/backgroundServices4.jpg";
import { useContext } from "react";
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
import axios from "axios";
import { BaseURL } from "../../utils/BaseURL";
import GetRouteURL from "../../utils/GetRouteURL";
// import { DarkModeContext } from "../../App";

const Product = () => {


  const [prod, setProd] = useState([]);

  useEffect(() => {
    const getProduct = () => {
      axios
        .get(`${BaseURL}api/v1/get_content/`)
        .then((res) => {

          setProd(res.data[0].pages[0].child_page);
          console.log(res.data[0].pages[0].child_page)
        })
        .catch((err) => {
          console.log("🚀 ~ file: Store.jsx:28 ~ .then ~ err:", err);
        });
    };

    getProduct();
  }, []);

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <ServiceInner>
        <Title $isDarkTheme={SiteStore.CheckDarkMode()}>Продукты</Title>
        <ProductItems>
          {prod?.filter(el => el.sub_type === "Продукты").map((e, i) => (
            <Link to={GetRouteURL(e.title)}>
            {/* <Link to={`/${e.id}`}> */}
              <ProductItem
                key={i}
                productTitle={e.title}
                productItemImg={BaseURL + e.img_url}
              />
            </Link>
          ))}
          {/* <Link to="/digitalPage">
            <ProductItem
              productTitle={"Цифровой двойник"}
              productItemImg={backgroundProduct1}
            />
          </Link>
          <Link to="/dataPage">
            <ProductItem
              productTitle={"Система преобразования и хранения данных"}
              productItemImg={backgroundProduct2}
            />
          </Link> */}
        </ProductItems>
        <Title $isDarkTheme={SiteStore.CheckDarkMode()}>Услуги</Title>
        <ServicesItems>
          {prod?.filter(el => el.sub_type === "Услуги").map((e, i) => (
            <Link to={GetRouteURL(e.title)}>
              <ProductItem
                key={i}
                productTitle={e.title}
                productItemImg={BaseURL + e.img_url}
              />
            </Link>
          ))}
          {/* <Link to="createProductPage">
            <ServicesItem
              servicesTitle={"Управление циклом создания продукта"}
              servicesItemImg={backgroundService1}
            />
          </Link>
          <Link to="softwarePage">
            <ServicesItem
              servicesTitle={"Разработка заказного ПО"}
              servicesItemImg={backgroundService2}
            />
          </Link>
          <Link to="consultationPage">
            <ServicesItem
              servicesTitle={"Консультационные услуги в области IT"}
              servicesItemImg={backgroundService3}
            />
          </Link>
          <Link to="automationPage">
            <ServicesItem
              servicesTitle={"Автоматизации бизнес-процессов"}
              servicesItemImg={backgroundService4}
            />
          </Link> */}
        </ServicesItems>
      </ServiceInner>
    </Container>
  );
};

export default observer(Product);

const ServiceInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const ServicesItems = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: space-between;
  @media screen and (max-width: 415px) {
    max-width: 415px;
    flex-direction: column;
    flex-wrap: wrap;
    justify-content: start;
    gap: 20px;
  }

  /*     @media (max-width: 1400px) { 
      justify-content:start;
    } 
    @media (max-width: 1079px) { 
      flex-wrap:wrap;
      justify-content:start;
      gap:40px;
    }  */
`;

const ProductItems = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;

  @media screen and (max-width: 415px) {
    flex-direction: column;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 8px;
  }

  /*     @media (max-width: 1400px) { 
    justify-content: space-evenly;
    } 
    @media (max-width: 1079px) { 
      flex-wrap:wrap;
    } */
`;

const Title = styled.div`
  font-family: "San Francisco Pro Display Semibold";
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  @media screen and (max-width: 415px) {
    font-size: 20px;
  }
`;
