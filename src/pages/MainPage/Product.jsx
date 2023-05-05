import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Container from '../../components/container/Container';
import ProductItem from '../../components/productItems/productItem';
import ServicesItem from '../../components/servicesItems/servicesItem';
import backgroundProduct1 from '../../image/product/backgroundProduct1.jpg';
import backgroundProduct2 from '../../image/product/backgroundProduct2.jpg';
import backgroundService1 from '../../image/product/backgroundServices1.jpg';
import backgroundService2 from '../../image/product/backgroundServices2.jpg';
import backgroundService3 from '../../image/product/backgroundServices3.jpg';
import backgroundService4 from '../../image/product/backgroundServices4.jpg';


const Product = () => {
  return (
    <Container>
      <ServiceInner>
        <Title>Продукты</Title>
        <ProductItems>
          <Link>
            <ProductItem
              productTitle={"Цифровой двойник"}
              productItemImg={backgroundProduct1}
            />
          </Link>
          <Link>
            <ProductItem
              productTitle={"Система преобразования и хранения данных"}
              productItemImg={backgroundProduct2}
            />
          </Link>
        </ProductItems>
        <Title>Услуги</Title>
        <ServicesItems>
          <Link>
            <ServicesItem
              servicesTitle={"Управление циклом создания продукта"}
              servicesItemImg={backgroundService1}
            />
          </Link>
          <Link>
            <ServicesItem
              servicesTitle={"Разработка заказного ПО"}
              servicesItemImg={backgroundService2}
            />
          </Link>
          <Link>
            <ServicesItem
              servicesTitle={"Консультационные услуги в области IT"}
              servicesItemImg={backgroundService3}
            />
          </Link>
          <Link>
            <ServicesItem
              servicesTitle={"Автоматизации бизнес-процессов"}
              servicesItemImg={backgroundService4}
            />
          </Link>
        </ServicesItems>
      </ServiceInner>
    </Container>
  )
}

export default Product


const ServiceInner = styled.div`
  display: flex;
  flex-direction:column;
  gap:24px;
`;

const ServicesItems = styled.div`
  display: flex;
  gap:20px;
  flex-wrap:wrap;
  justify-content: space-between;
`;

const ProductItems = styled.div`
  display: flex;
  justify-content: space-between;
  gap:20px;
`;

const Title = styled.div`
  font-family: 'San Francisco Pro Display Regular';
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  color: #676767;
`;