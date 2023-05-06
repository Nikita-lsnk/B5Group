import React from 'react'
import styled from 'styled-components'

const ServicesItem = ({ servicesTitle, servicesItemImg }) => {
  return (
    <ServicesItemsBlock>
      <ServicesImg src={servicesItemImg} />
      <ServicesTitle>{servicesTitle} </ServicesTitle>
    </ServicesItemsBlock>
  )
}

export default ServicesItem


const ServicesImg = styled.img`
  border-radius:20px;
  box-shadow: 4px 11px 27px 15px rgba(34, 60, 80, 0.2);
`;
const ServicesTitle = styled.div`
  font-family: 'San Francisco Pro Display Semibold';
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  display: flex;
  align-items: flex-end;
  color: var(--white_color);
  text-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
  padding:16px;
  position:absolute;
  bottom:0;

  max-width:250px;

`;
const ServicesItemsBlock = styled.div`
  display: flex;
  gap:20px;
  flex-wrap: wrap;
  position:relative;
`;