import React from 'react'
import styled from 'styled-components'
import { useContext } from 'react'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from '../../App'

const AdvantItem = ({picture, title, why, subtitle}) => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <AdvantList>
      <BlockLogo>
        <Img src={picture} alt='logo' />
        <BlockText $isDarkTheme={SiteStore.CheckDarkMode()}>{title}</BlockText>
      </BlockLogo>
      <AdvantInfo>
        <BlockWhy>{why}</BlockWhy>
        <AdvantSubtitle $isDarkTheme={SiteStore.CheckDarkMode()}>
          {subtitle}
        </AdvantSubtitle>
      </AdvantInfo>
    </AdvantList>
  )
}

export default observer(AdvantItem)

const AdvantList = styled.div`
  display: flex;
  gap: 16px;
  @media screen and (max-width: 415px) {
    flex-direction: column;
  }
  @media screen and (max-height: 415px){
    display: block;
    
  }
`;
const BlockLogo = styled.div`
  position: relative;
  @media screen and (max-width: 415px) {
    width: calc(100% - 0px);
  }
  @media screen and (max-height: 415px) {
    margin-bottom: 16px;
  }
`;
const BlockText = styled.span`
  position: absolute;
  left: 20px;
  bottom: 20px;
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 24px;
  color: var(--white_color);
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#fff"};
  line-height: 31.2px;
  max-width: 350px;
  @media screen and (max-width: 415px) {
    font-size: 16px;
    line-height: 20.08px;
    max-width: 265px;
  }
`;
const AdvantInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
const BlockWhy = styled.span`
  color: #C6D0EB;
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 12px;
  line-height: 14.32px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;
const AdvantSubtitle = styled.span`
  font-size: 20px;
  font-weight: 400;
  line-height: 31.03px;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  @media screen and (max-width: 415px) {
    font-size: 14px;
  }
`;
const Img = styled.img`
  border-radius: 20px;
  box-shadow: 0px 10px 40px rgba(0, 0, 0, 0.25);
  @media screen and (max-width: 415px) {
    width: 100%;
    height: 200px;
  }
  @media screen and (max-height: 415px){
    width: 100%;
    max-height: 280px;
  }
`;