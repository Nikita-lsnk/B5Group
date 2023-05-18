import React from 'react'
import styled from 'styled-components'
import { useContext } from 'react'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from '../../App'

const WorkBlockItem = ({picture, textMini, why, title}) => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <WorkItem>
      <BlockLogo>
        <Img src={picture} alt='logo' />
        <BlockTextMini $isDarkTheme={SiteStore.CheckDarkMode()}>{textMini}</BlockTextMini>
      </BlockLogo>
      <WorkInfo>
        <BlockWhy $isDarkTheme={SiteStore.CheckDarkMode()}>{why}</BlockWhy>
        <AboutTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
          {title}
        </AboutTitle>
      </WorkInfo>
    </WorkItem>
  )
}

export default observer(WorkBlockItem)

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