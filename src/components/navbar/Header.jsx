import React from "react";
import mainLogoGray from "../../image/header/mainLogoGray.svg";
import mainLogoWhite from "../../image/header/mainLogoWhite.svg";
import logoTelegram from "../../image/header/logoTelegram.svg";
import logoWhatsApp from "../../image/header/logoWhatsApp.svg";
import { Link } from "react-router-dom";
import styled from "styled-components";
import DarkMode from "../darkTheme/DarkMode";
import { usePersistentStore } from "../../store/RootStore";
// import { DarkModeContext } from "../../App";
import { useContext } from "react";
import { observer } from "mobx-react-lite";

const Header = () => {
  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <WrapperHeader $isDarkTheme={SiteStore.CheckDarkMode()}>
      <MainContent>
        <LogoLink to="/">
          <MainLogoImg
            src={SiteStore.CheckDarkMode() ? mainLogoWhite : mainLogoGray}
            alt="Лого"
          />
        </LogoLink>
        <NavLink>
          <StyledLink $isDarkTheme={SiteStore.CheckDarkMode()} to="/">
            Услуги
          </StyledLink>
          <StyledLink $isDarkTheme={SiteStore.CheckDarkMode()} to="/aboutCompany">
            О компании
          </StyledLink>
          <StyledLink $isDarkTheme={SiteStore.CheckDarkMode()} to="/contacts">
            Контакты
          </StyledLink>
        </NavLink>
      </MainContent>
      <DownContent>
        <MainInfo>
          <WorkMode>
            <Title>Режим работы</Title>
            <Title>Пн - Пт: 9.00 - 18.00</Title>
            <Title>Сб - Вс: Выходные</Title>
          </WorkMode>
          <DarkModeBlock>
            <DarkMode />
            <DarkModeTitle>Тёмный режим</DarkModeTitle>
          </DarkModeBlock>
        </MainInfo>
        <InfoCompany>
          <PolicyBlock>
            <CompanyLink $isDarkTheme={SiteStore.CheckDarkMode()} to="/privacyPolicy">
              Политика <br />
              конфиденциальности
            </CompanyLink>
            <CompanyLink $isDarkTheme={SiteStore.CheckDarkMode()} to="requisites">
              Реквизиты
            </CompanyLink>
          </PolicyBlock>
          <Signature>
            <Title>©️ {new Date().getFullYear()} OOO “Б5Г” </Title>
          </Signature>
        </InfoCompany>
      </DownContent>
    </WrapperHeader>
  );
};


export default observer(Header);

const WrapperHeader = styled.div`
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 270px;
  max-width: 270px;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  height: 100vh;
  width: calc(100% - 32px);
  position: fixed;
  padding-left:16px;
  border-right:1px solid #D9D9D9 ;

  @media screen and (max-width: 916px) {
    display: none;
  }
  @media screen and (max-width: 415px) {
    display: none;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 20px;
`;

const MainLogoImg = styled.img``;

const LogoLink = styled(Link)``;

const Img = styled.img`
  transition: 0.2s;
  :hover,
  :focus {
    opacity: 0.5;
    cursor: pointer;
  }
`;

const NavLink = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  font-size: 20px;
  font-weight: 400;
  line-height: 20px;
  transition: 0.2s;
  :hover,
  :focus {
    cursor: pointer;
    color: #b0b0b0;
  }
`;

const DownContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 80px;
`;

const MainInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const WorkMode = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
`;

const SocialBlock = styled.div`
  display: flex;
  gap: 16px;
`;

const LogoBlock = styled.div``;

const DarkModeBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const DarkModeTitle = styled.div``;

const InfoCompany = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const PolicyBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CompanyLink = styled(Link)`
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  text-decoration: none;
  font-size: 16px;
  font-weight: 400;
  line-height: 19.09px;
  transition: 0.2s;
  :hover,
  :focus {
    cursor: pointer;
    color: #b0b0b0;
  }
`;

const Signature = styled.div`
  margin-bottom: 20px;
`;
