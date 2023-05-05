import React from 'react'
import styled from 'styled-components'

const ProductItem = ({ productTitle, productItemImg }) => {
  return (
    <ProductItemsBlock>
      <ProductImg src={productItemImg} />
      <ProductTitle>{productTitle} </ProductTitle>
    </ProductItemsBlock>
  )
}

export default ProductItem


const ProductImg = styled.img`
  border-radius:20px;
  box-shadow: 4px 11px 27px 15px rgba(34, 60, 80, 0.2);
`;

const ProductTitle = styled.div`
  font-family: 'San Francisco Pro Display Regular';
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  display: flex;
  align-items: flex-end;
  color: #FFFFFF;
  text-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
  padding:16px;
  position:absolute;
  max-width:400px;

`;
const ProductItemsBlock = styled.div`
  display: flex;
  gap:20px;
  flex-wrap: wrap;
  position:relative;
`;