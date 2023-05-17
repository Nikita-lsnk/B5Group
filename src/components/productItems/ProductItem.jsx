import React from 'react'
import styled from 'styled-components'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';

const ProductItem = ({ productTitle, productItemImg }) => {
  const { SiteStore } = usePersistentStore();
  return (
    <ProductItemsBlock>
      <ProductImg src={productItemImg} />
      <ProductTitle $isDarkTheme={SiteStore.CheckDarkMode()}>{productTitle} </ProductTitle>
    </ProductItemsBlock>
  )
}

export default observer(ProductItem)

const ProductImg = styled.img`
  border-radius:20px;
  box-shadow: 4px 11px 27px 15px rgba(34, 60, 80, 0.2);

  @media screen and (max-width: 1375px) {
    min-width:0;
    width:100%;
  }
    /* @media screen and (max-width: 415px) { 
      min-width: 0;
      max-width: 100%;
      object-fit: cover;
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
  text-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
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
`;
