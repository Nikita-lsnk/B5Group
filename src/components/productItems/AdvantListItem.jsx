import React from 'react'
import styled from 'styled-components'
import { observer } from "mobx-react-lite";
import { usePersistentStore } from "../../store/RootStore";
import checkMarkWhite from '../../image/product/productPage/checkMarkWhite.svg'
import checkMarkGray from '../../image/product/productPage/checkMarkGray.svg'

const AdvantListItem = ({ subtitle, bullet_type, bullet }) => {
  const { SiteStore } = usePersistentStore();
  return (
    <AdvantList>
      {
        bullet_type == "TEXT" && (<AdvDiv $isDarkTheme={SiteStore.CheckDarkMode()} alt='mark' >{bullet}</AdvDiv>)
      }
      {
        bullet_type == "IMG" && (<AdvImg src={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite} alt='mark' />)
      }
      <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
        {subtitle}
      </SubTitle>
    </AdvantList>
  )
}

export default observer(AdvantListItem);

const SubTitle = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#000"};
  @media screen and (max-width: 415px) {
    font-size: 14px;
    font-weight: 21.72px;
  }
`;

const AdvantList = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  text-align: justify;
  @media screen and (max-width: 415px) {
    align-items: flex-start;
    text-align: left;
  }
`;

const AdvImg = styled.img`
  box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.15);
  border-radius:8px;
  
`;

const AdvDiv = styled.div`
  box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.15);
  border-radius:8px;
  font-weight: 600;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767 "};
  display: flex;
  min-width: 48px;
  min-height: 48px;
  background: ${props => props.$isDarkTheme ? "#323940" : "#ECF1F4"};
  align-content: center;
  align-items: center;
  justify-content: center;
`;