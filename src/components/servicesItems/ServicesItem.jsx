import React from "react";
import styled from "styled-components";
import { useContext } from "react";
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from "../../App";

const ServicesItem = ({ servicesTitle, servicesItemImg }) => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <ServicesItemsBlock>
      <ServicesImg src={servicesItemImg} />
      <ServicesTitle $isDarkTheme={SiteStore.CheckDarkMode()}>{servicesTitle} </ServicesTitle>
    </ServicesItemsBlock>
  );
};

export default observer(ServicesItem);

const ServicesImg = styled.img`
  border-radius: 20px;
  box-shadow: 4px 11px 27px 15px rgba(34, 60, 80, 0.2);

  @media screen and (max-width: 1375px) {
    min-width:0;
    width:100%;
  }
  /* @media screen and (max-width: 415px) {
    width: 100%;
    height: 200px;
  } */
`;
const ServicesTitle = styled.div`
  font-family: "San Francisco Pro Display Semibold";
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  display: flex;
  align-items: flex-end;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#fff")};
  text-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
  padding: 16px;
  position: absolute;
  bottom: 0;
  max-width: 250px;

    @media screen and (max-width: 550px) { 
      font-size: 18px;
    }
  @media screen and (max-width: 415px) {
    bottom: 0;
    font-size: 16px;
  }
`;
const ServicesItemsBlock = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  position: relative;
`;
