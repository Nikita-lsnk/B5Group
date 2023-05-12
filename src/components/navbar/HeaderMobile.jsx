import React, { useState } from "react";
import LogoMobileWhiteImg from "../../image/header/MainLogoMobileWhite.svg";
import LogoMobileGrayImg from "../../image/header/MainLogoMobileGray.svg";
import { Link } from "react-router-dom";
import styled from "styled-components";
import DarkMode from "../darkTheme/DarkMode";
import { DarkModeContext } from "../../App";
import { useContext } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import "./Mobile.css";

const HeaderMobile = () => {
  const { isDarkTheme } = useContext(DarkModeContext);
  const [nav, setNav] = useState(false);

  return (
    <WrapperHeaderMobile $isDarkTheme={isDarkTheme}>
      <ContainerHeaderMobile>
        <NavContent>
          <MainLogoMobileLink to="/">
            <MainLogoMobile
              src={isDarkTheme ? LogoMobileWhiteImg : LogoMobileGrayImg}
              alt="Лого"
              onClick={() => setNav(false)}
            />
          </MainLogoMobileLink>
          <BurgerBtn onClick={() => setNav(!nav)}>
            {nav ? (
              <AiOutlineClose
                size={25}
                color={isDarkTheme ? "white" : "#676767"}
              />
            ) : (
              <AiOutlineMenu
                color={isDarkTheme ? "white" : "#676767"}
                size={25}
              />
            )}
          </BurgerBtn>
        </NavContent>
        <MenuContent
          onClick={() => setNav(false)}
          className={nav ? "active" : ""}
          $isDarkTheme={isDarkTheme}
        >
          <MainContent onClick={(e) => e.stopPropagation()}>
            <NavLink>
              <StyledLink
                $isDarkTheme={isDarkTheme}
                to="/"
                onClick={() => setNav(false)}
              >
                Услуги
              </StyledLink>
              <StyledLink
                $isDarkTheme={isDarkTheme}
                to="/aboutCompany"
                onClick={() => setNav(false)}
              >
                О компании
              </StyledLink>
              <StyledLink
                $isDarkTheme={isDarkTheme}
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
                <Title $isDarkTheme={isDarkTheme}>Режим работы</Title>
                <Title $isDarkTheme={isDarkTheme}>Пн - Пт: 9.00 - 18.00</Title>
                <Title $isDarkTheme={isDarkTheme}>Сб - Вс: Выходные</Title>
              </WorkMode>
              <DarkModeBlock>
                <DarkMode />
                <DarkModeTitle $isDarkTheme={isDarkTheme}>
                  Тёмный режим
                </DarkModeTitle>
              </DarkModeBlock>
            </MainInfo>
            <InfoCompany>
              <PolicyBlock>
                <CompanyLink
                  $isDarkTheme={isDarkTheme}
                  to="/privacyPolicy"
                  onClick={() => setNav(false)}
                >
                  Политика <br />
                  конфиденциальности
                </CompanyLink>
                <CompanyLink
                  $isDarkTheme={isDarkTheme}
                  to="requisites"
                  onClick={() => setNav(false)}
                >
                  Реквизиты
                </CompanyLink>
              </PolicyBlock>
              <Signature>
                <Title $isDarkTheme={isDarkTheme}>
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

export default HeaderMobile;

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
  @media screen and (max-width: 415px) {
    display: flex;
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
`;
const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 20px;
`;
const NavLink = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  font-size: 26px;
  font-weight: 700;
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
