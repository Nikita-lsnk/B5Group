import React from 'react'
import styled from 'styled-components'
import { useContext } from 'react'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from '../../App'

const WorkStackItem = ({ picture, textMini, why, title }) => {

  const { SiteStore } = usePersistentStore();
  return (
    <WorkItem>
      <BlockLogo>
        <Img src={picture} alt='logo' />
        <BlockTextMini $isDarkTheme={SiteStore.CheckDarkMode()}>{textMini}</BlockTextMini>
      </BlockLogo>
      <WorkInfo>
        <AboutTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
          <StyledLink $isDarkTheme={SiteStore.CheckDarkMode()} href='https://stackrus.ru/preview' target="_blank">СтэкРус.</StyledLink> Разработана трейдинговая площадка, которая помогает заключать сделки по покупке/продаже продукции для любой сферы деятельности, а также осуществлять управление отделом продаж. ПО успешно <StyledLink href='https://documentcloud.wondershare.com/clientShare/review/bpcFVoayn8Msp0rtjRcN4bVtfTvuzkWgJbyl6462GDNHnhqnu4acqDv7C8R_YnQFP5Zg0BmZn3NB5UFuAMe4Ng' target="_blank" $isDarkTheme={SiteStore.CheckDarkMode()}>сертифицировано</StyledLink> в Министерстве циврового развития и <StyledLink href='https://reestr.digital.gov.ru/reestr/1578359/' target="_blank" $isDarkTheme={SiteStore.CheckDarkMode()}>размещено </StyledLink> в едином реестре российских программ.
        </AboutTitle>
      </WorkInfo>
    </WorkItem>
  )
}

export default observer(WorkStackItem)

const StyledLink = styled.a`
  font-weight: 700;
  text-decoration: none;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};  
  cursor: pointer;
`;

const WorkItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-width: 300px;
  @media screen and (max-width: 415px) {
    max-width: unset;
  }
  @media screen and (max-height: 415px) {
    max-width: unset;
    
  }
  
`;
const BlockLogo = styled.div`
  position: relative;
  @media screen and (max-width: 415px) {
    width: calc(100% - 0px);
  }
`;
const BlockText = styled.span`
  position: absolute;
  left: 20px;
  bottom: 20px;
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 24px;
  line-height: 31.2px;
  max-width: 350px;
`;
const BlockTextMini = styled(BlockText)`
  max-width: 265px;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#fff"};
  @media screen and (max-width: 415px) {
    font-size: 16px;
    line-height: 20.8px;
  }
  
`;
const BlockWhy = styled.span`
  color: ${props => props.$isDarkTheme ? "#B0B0B0" : "#C6D0EB"};
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 12px;
  line-height: 14.32px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;
const AboutTitle = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  @media screen and (max-width: 415px) {
    font-size: 14px;
    line-height: 21.72px;
  }
`;
const WorkInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  
`;
const Img = styled.img`
  border-radius: 20px;
  box-shadow: 0px 15px 30px rgba(0, 0, 0, 0.25);
  @media screen and (max-width: 415px) {
    width: 100%;
    height:200px;
  }
  @media screen and (max-height: 415px) {
    width: 100%;
    max-height: 280px;
  }
`;