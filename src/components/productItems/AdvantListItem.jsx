import React from 'react'
import styled from 'styled-components'
import { useContext } from 'react'
import { observer } from "mobx-react-lite";
import { usePersistentStore } from "../../store/RootStore";
// import { DarkModeContext } from '../../App'

const AdvantListItem = ({ picture, subtitle }) => {
  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <AdvantList>
      <AdvImg src={picture} alt='mark' />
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