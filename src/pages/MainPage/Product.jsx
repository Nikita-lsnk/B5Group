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

  const [isLoading, setIsLoading] = useState(true)
  const [prod, setProd] = useState([]);
  const { SiteStore } = usePersistentStore();
  
  function SortCats(res){
    let answer = [];
    res.map((e)=> {
      
      if(!answer.find((el) => el.type == e.sub_type)){
         answer.push({
          type: e.sub_type,
          data: [{
            title: e.title,
            img:BaseURL + e.img_url
          }]
         });
      }else{
        answer.find((el) => el.type == e.sub_type).data.push(
          {
            title: e.title,
            img:BaseURL + e.img_url
          }
        );
      }
    })
    return answer;
  };

  const getProduct = () => {
      axios
        .get(`${BaseURL}api/v1/get_content/`)
        .then((res) => {
          setProd(SortCats(res.data[0].pages[0].child_page));
          setIsLoading(false)
        })
        .catch((err) => {
          alert("🚀 ~ file: Store.jsx:28 ~ .then ~ err:", err)
        });
    };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <Container>
     {
      !isLoading && (
        <ServiceInner>
        {
          prod?.map((e) => (
            <>
            <Title $isDarkTheme={SiteStore.CheckDarkMode()}>{e.type}</Title>
            <ServicesItems>
              {e.data.map((el, i) => (
                <Link to={GetRouteURL(el.title)}>
                  <ProductItem
                    key={i}
                    productTitle={el.title}
                    productItemImg={el.img}
                  />
                </Link>
              ))}
            </ServicesItems>
            </>
          ))
        }
      </ServiceInner>
      )
     }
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
