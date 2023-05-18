import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';

const ProductItem = ({ productTitle, productItemImg, textPosition }) => {
  const { SiteStore } = usePersistentStore();

  const [textPositions, setTextPosition] = useState();
  useEffect(() => {
    textPosition == "FLEX_END" ? setTextPosition("flex-end") : setTextPosition("flex-start")
  }, []);

  return (
    <>
      {
        textPositions && (
          <ProductItemsBlock
            $textPositions={textPositions}
          >
            <ProductImg src={productItemImg} />
            <ProductTitle $isDarkTheme={SiteStore.CheckDarkMode()}>{productTitle} </ProductTitle>
          </ProductItemsBlock>
        )
      }
    </>
  )
}

export default observer(ProductItem)

const ProductImg = styled.img`
  border-radius:20px;
  filter: brightness(90%);
  box-shadow: 4px 11px 27px 15px rgba(34, 60, 80, 0.2);

  @media screen and (max-width: 1375px) {
    min-width:0;
    width:100%;
  }
    /* @media screen and (max-width: 415px) { 
      min-width: 0;
      max-width: 100%;
      object-fit: cover;

      min-height:280px;
    } 
    @media screen and (max-height: 415px) {
      min-width: 0;
      max-width: 100%;
      object-fit: cover;
      min-height:380px;
    
  }
      min-height:200px;
    }  */
`;

const ProductTitle = styled.div`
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
    }
    @media screen and (max-width: 415px) { 
      bottom:0;
      font-size: 16px;
    } 
  

`;
const ProductItemsBlock = styled.div`
  display: flex;
  gap:20px;
  flex-wrap: wrap;
  position:relative;
  align-items: ${props => props.$textPositions};
`;
