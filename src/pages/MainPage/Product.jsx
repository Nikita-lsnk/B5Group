import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import Container from "../../components/container/Container";
import ProductItem from "../../components/productItems/ProductItem";
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
import axios from "axios";
import { BaseURL } from "../../utils/BaseURL";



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
            id: e.id,
            title: e.title,
            img:BaseURL + e.img_url,
            testPosition: e.title_position_on_image
          }]
         });
      }else{
        answer.find((el) => el.type == e.sub_type).data.push(
          {
            id: e.id,
            title: e.title,
            img:BaseURL + e.img_url,
            testPosition: e.title_position_on_image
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
          alert("Ошибка загрузки данных")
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
                <Link to={`/page_tamplate?id=${el.id}`}>
                  <ProductItem
                    key={i}
                    textPosition={el.testPosition}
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
  @media screen and (max-width: 1375px) {
    display:grid;
    grid-template-columns: 1fr 1fr;
    grid-gap:2em;
  }
  @media screen and (max-width: 415px) {
    display: flex;
    max-width: 415px;
    flex-direction: column;
    justify-content: start;

  }
  @media screen and (max-height: 415px) {
    display:grid;
    grid-template-columns: 1fr 1fr;
    grid-gap:2em;
    width: fit-content;
  }

`;

const ProductItems = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
    @media screen and (max-width: 1375px) {
    display:grid;
    grid-template-columns: 1fr 1fr;
    grid-gap:2em;
  }

  @media screen and (max-width: 415px) {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 8px;
  }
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
