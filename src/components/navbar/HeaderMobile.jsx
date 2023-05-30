import React, { useState } from "react";
import LogoMobileWhiteImg from "../../image/header/MainLogoMobileWhite.svg";
import LogoMobileGrayImg from "../../image/header/MainLogoMobileGray.svg";
import { Link } from "react-router-dom";
import styled from "styled-components";
import DarkMode from "../darkTheme/DarkMode";
import { usePersistentStore } from "../../store/RootStore";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import "./Mobile.css";
import { observer } from "mobx-react-lite";

const HeaderMobile = () => {
  const { SiteStore } = usePersistentStore();
  const [nav, setNav] = useState(false);

  return (
    <WrapperHeaderMobile $isDarkTheme={SiteStore.CheckDarkMode()}>
      <ContainerHeaderMobile>
        <NavContent>
          <MainLogoMobileLink to="/">
            <MainLogoMobile
              src={SiteStore.CheckDarkMode() ? LogoMobileWhiteImg : LogoMobileGrayImg}
              alt="Лого"
              onClick={() => setNav(false)}
            />
          </MainLogoMobileLink>
          <BurgerBtn onClick={() => setNav(!nav)}>
            {nav ? (
              <AiOutlineClose
                size={25}
                color={SiteStore.CheckDarkMode() ? "white" : "#676767"}
              />
            ) : (
              <AiOutlineMenu
                color={SiteStore.CheckDarkMode() ? "white" : "#676767"}
                size={25}
              />
            )}
          </BurgerBtn>
        </NavContent>
        <MenuContent
          onClick={() => setNav(false)}
          className={nav ? "active" : ""}
          $isDarkTheme={SiteStore.CheckDarkMode()}
        >
          <MainContent onClick={(e) => e.stopPropagation()}>
            <NavLink>
              <StyledLink
                $isDarkTheme={SiteStore.CheckDarkMode()}
                to="/"
                onClick={() => setNav(false)}
              >
                Услуги
              </StyledLink>
              <StyledLink
                $isDarkTheme={SiteStore.CheckDarkMode()}
                to="/aboutCompany"
                onClick={() => setNav(false)}
              >
                О компании
              </StyledLink>
              <StyledLink
                $isDarkTheme={SiteStore.CheckDarkMode()}
                to="/contacts"
                onClick={() => setNav(false)}
              >
                Контакты
              </StyledLink>
            </NavLink>
          </MainContent>
          <DownContent onClick={(e) => e.stopPropagation()}>
            <MainInfo>
              <WorkMode>
                <Title $isDarkTheme={SiteStore.CheckDarkMode()}>Режим работы</Title>
                <Title $isDarkTheme={SiteStore.CheckDarkMode()}>Пн - Пт: 9.00 - 18.00</Title>
                <Title $isDarkTheme={SiteStore.CheckDarkMode()}>Сб - Вс: Выходные</Title>
              </WorkMode>
              <DarkModeBlock>
                <DarkMode />
                <DarkModeTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
                  Тёмный режим
                </DarkModeTitle>
              </DarkModeBlock>
            </MainInfo>
            <InfoCompany>
              <PolicyBlock>
                <CompanyLink
                  $isDarkTheme={SiteStore.CheckDarkMode()}
                  to="/privacyPolicy"
                  onClick={() => setNav(false)}
                >
                  Политика <br />
                  конфиденциальности
                </CompanyLink>
                <CompanyLink
                  $isDarkTheme={SiteStore.CheckDarkMode()}
                  to="requisites"
                  onClick={() => setNav(false)}
                >
                  Реквизиты
                </CompanyLink>
              </PolicyBlock>
              <Signature>
                <Title $isDarkTheme={SiteStore.CheckDarkMode()}>
                  ©️ {new Date().getFullYear()} OOO “Б5Г”{" "}
                </Title>
              </Signature>
            </InfoCompany>
          </DownContent>
        </MenuContent>
      </ContainerHeaderMobile>
    </WrapperHeaderMobile>
  );
};

export default observer(HeaderMobile);

const BurgerBtn = styled.div`
  align-self: center;
`;
const MainLogoMobileLink = styled(Link)``;
const MainLogoMobile = styled.img``;
const ContainerHeaderMobile = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
`;
const WrapperHeaderMobile = styled.div`
  z-index: 12;
  background: ${(props) => (props.$isDarkTheme ? "#22272B" : "white")};
  position: fixed;
  width: 100%;
  padding-top: 24px;
  padding-bottom: 24px;
  padding-left: 16px;
  display: none;
  @media screen and (max-width: 1375px) {
    display: flex;
  }
  @media screen and (max-width: 415px) {
    display: flex;
  }
  @media screen and (max-height: 515px) {
    padding-top: 0;
    padding-top: 10px;
    padding-bottom: 0;
    padding-bottom: 10px;
  }
  
`;
const NavContent = styled.div`
  display: flex;
  justify-content: space-between;
  z-index: 11;
  width: calc(100% - 32px);
  
`;
const MenuContent = styled.div`
  position: fixed;
  display: flex;
  flex-direction: column;
  gap: 220px;
  margin: 0;
  top: 70px;
  left: -110%;
  padding-left: 18px;
  background-color: ${(props) => (props.$isDarkTheme ? "#22272B" : "white")};
  width: 100%;
  height: 100vh;
  z-index: 11;
  @media screen and (max-height: 415px) {
    gap:10px;
  }

  @media screen and (max-height: 515px) {
    top: 35px;
    gap: 10px;
    min-height: 600px;
    /* justify-content: space-between; */
  }
  @media screen and (max-width: 1375px) {
    max-width: 1015px;
  }
`;
const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 20px;
    @media screen and (max-width: 1375px) {
    margin-top: 11px;
  }
  
`;
const NavLink = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  @media screen and (max-height: 515px) {
    gap: 3px;
  }
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  font-size: 26px;
  font-weight: 400;
  line-height: 20px;
  transition: 0.2s;
  :hover,
  :focus {
    cursor: pointer;
    color: #b0b0b0;
  }

  @media screen and (max-height: 515px) {
    font-size: 18px;
  }
    @media screen and (max-height: 415px) {
    font-size: 20px;
  }
`;

const DownContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const MainInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const WorkMode = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  color: ${(props) => (props.$isDarkTheme ? "white" : "#22272B")};
  @media screen and (max-height: 515px) {
    font-size: 12px;
  }
`;

const DarkModeBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  
`;

const DarkModeTitle = styled.div`
  color: ${(props) => (props.$isDarkTheme ? "white" : "#22272B")};
`;

const InfoCompany = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media screen and (max-height: 515px) {
    gap: 0px;
  }
    @media screen and (max-width: 1375px) { 
     gap:2px;
    }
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
