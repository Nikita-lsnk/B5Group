import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import Container from "../components/container/Container";
import ProductItem from "../components/productItems/ProductItem";
import { usePersistentStore } from "../store/RootStore";
import { observer } from 'mobx-react-lite';
import axios from "axios";
import { BaseURL } from "../utils/BaseURL";
// import prodLogo from '../image/stackrus/prodLogo.png'




const Product = () => {

  const [isLoading, setIsLoading] = useState(true)
  const [prod, setProd] = useState([]);
  const { SiteStore } = usePersistentStore();


  function SortCats(res) {
    let answer = [];
    res.map((e) => {

      if (!answer.find((el) => el.type == e.sub_type)) {
        answer.push({
          type: e.sub_type,
          data: [{
            id: e.id,
            title: e.title,
            img: BaseURL + e.img_url,
            testPosition: e.title_position_on_image
          }]
        });
      } else {
        answer.find((el) => el.type == e.sub_type).data.push(
          {
            id: e.id,
            title: e.title,
            img: BaseURL + e.img_url,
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
        setProd(SortCats(res.data.find((e) => e.is_main_page == true).pages.child_page));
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
              prod?.map((e, i) => (
                <>

                  <Title $isDarkTheme={SiteStore.CheckDarkMode()}>{e.type}</Title>

                  <ServicesItems>
                    {
                      i === 0 && (
                        <Link to="/stackRus" >
                          <StackBlock>

                            <MainImgStack src="https://res.cloudinary.com/dmxoqnqsu/image/upload/v1687421927/prodLogo_ikwxiz.png" />
                            <MainTitleStack>СтэкРус</MainTitleStack>

                          </StackBlock>
                        </Link>
                      )
                    }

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

const StackBlock = styled.div`
  display: flex;
  gap:20px;
  flex-wrap: wrap;
  position:relative;
  
`;

const MainImgStack = styled.img`
  border-radius:20px;
  filter: brightness(90%);
  box-shadow: 4px 11px 27px 15px rgba(34, 60, 80, 0.2);
  
  @media screen and (max-width: 1375px) {
    min-width:0;
    width:100%;
    max-height:100%;
  }
`;

const MainTitleStack = styled.span`
  font-family: 'San Francisco Pro Display Semibold';
  font-style: normal;
  font-size: 24px;
  line-height: 130%;
  display: flex;
  align-items: flex-end;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#fff"};
  text-shadow: 0px 0px 10px #000000;
  padding:16px;
  position:absolute;
  max-width:400px;
    @media screen and (max-width: 550px) { 
      font-size: 18px;
      display: flex;
      bottom:0;
      font-size: 16px;
    }
    @media screen and (max-width: 415px) { 
      display: flex;
      bottom:0;
      font-size: 16px;
    } 
  
`;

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
  @media screen and (max-width: 515px) {
    grid-template-columns: 1fr;

  }
  @media screen and (max-height: 415px) {
    display:grid;
    grid-template-columns: 1fr 1fr;
    grid-gap:2em;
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
