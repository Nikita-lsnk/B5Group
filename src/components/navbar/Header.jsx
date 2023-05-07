import React from 'react'
import mainLogo from '../../image/header/mainLogo.svg'
import logoTelegram from '../../image/header/logoTelegram.svg'
import logoWhatsApp from '../../image/header/logoWhatsApp.svg'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import DarkMode from '../darkTheme/DarkTheme'


const Header = () => {
  return (
    <WrapperHeader>
      <MainContent>
        <LogoLink to="/">
          <MainLogoImg src={mainLogo} alt="Лого" />
        </LogoLink>
        <NavLink>
          <StyledLink to="/">Услуги</StyledLink>
          <StyledLink to="/aboutCompany">О компании</StyledLink>
          <StyledLink to="/contacts">Контакты</StyledLink>
        </NavLink>
      </MainContent>
      <DownContent>
        <MainInfo>
          <WorkMode>
            <Title>Режим работы</Title>
            <Title>Пн - Пт: 9.00 - 18.00</Title>
            <Title>Сб - Вс: Выходные</Title>
          </WorkMode>
          <SocialBlock>
            <LogoBlock>
              <Img src={logoTelegram} alt="Лого" />
            </LogoBlock>
            <LogoBlock>
              <Img src={logoWhatsApp} alt="Лого" />
            </LogoBlock>
          </SocialBlock>
          <DarkModeBlock>
            <DarkMode />
            <DarkModeTitle>Тёмный режим</DarkModeTitle>
          </DarkModeBlock>
        </MainInfo>
        <InfoCompany>
          <PolicyBlock>
            <CompanyLink to='/privacyPolicy'>Политика <br />конфиденциальности</CompanyLink>
            <CompanyLink to='requisites'>Реквизиты</CompanyLink>
          </PolicyBlock>
          <Signature>
            <Title>©️ 2023 OOO “Б5Г” </Title>
          </Signature>
        </InfoCompany>
      </DownContent>
    </WrapperHeader>
  )
}

export default Header




const WrapperHeader = styled.div`
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 270px;
  color: var(--gray_color);
  border-right: 1px solid #D9D9D9;
  height: 100vh;
  width:calc(100%-32px);
  /* position:fixed; */
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 20px;
`;

const MainLogoImg = styled.img`
  fill:red;
`;
const LogoLink = styled(Link)`

`;

const Img = styled.img`
  
  transition: 0.2s;
  :hover, :focus{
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
  color: var(--gray_color);
  
  font-size: 20px;
  font-weight: 400;
  line-height: 20px;
  transition: 0.2s;
  :hover,:focus{
    cursor: pointer;
    color: #B0B0B0;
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

const LogoBlock = styled.div`

`;

const DarkModeBlock = styled.div`
display: flex;
align-items:center;
gap:20px;
`;

const DarkModeTitle = styled.div`
`;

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
  color: var(--gray_color);
  text-decoration: none;
  font-size: 16px;
  font-weight: 400;
  line-height: 19.09px;
  transition: 0.2s;
  :hover,:focus{
    cursor: pointer;
    color: #B0B0B0;
  }
`;

const Signature = styled.div`
  margin-bottom: 20px;
`;
