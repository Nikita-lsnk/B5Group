import React from 'react'
import mainLogo from '../../image/header/mainLogo.png'
import logoTelegram from '../../image/header/logoTelegram.png'
import logoWhatsApp from '../../image/header/logoWhatsApp.png'
import { Link } from 'react-router-dom'
import styled from 'styled-components'



const Header = () => {
  return (
    <Wrapper>
      <Container>
        <MainContent>
          <LogoLink to="/">
            <Img src={mainLogo} alt="Лого"/>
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
                <Img src={logoTelegram} alt="Лого"/>
              </LogoBlock>
              <LogoBlock>
                <Img src={logoWhatsApp} alt="Лого"/>
              </LogoBlock>
            </SocialBlock>
            <DarkMode>
              <Title>Тёмный режим</Title>
            </DarkMode>
          </MainInfo>
          <InfoCompany>
            <PolicyBlock>
              <CompanyLink to="/privacyPolicy">Политика конфиденциальности</CompanyLink>
              <CompanyLink href='#'>Реквизиты</CompanyLink>
            </PolicyBlock>
            <Signature>
              <Title>©️ 2023 OOO “Б5Г” </Title>
            </Signature>
          </InfoCompany>
          
        </DownContent>
      </Container>
    </Wrapper>
  )
}

export default Header

const Wrapper = styled.div`
  display: flex;
  margin: 0;
  max-height: 100vh;
`;
const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 270px;

  color: #676767;
  border-right: 1px solid #D9D9D9;
`;
const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 20px;
`;
const LogoLink = styled(Link)`

`;
const Img = styled.img`

`;
const NavLink = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
const StyledLink = styled(Link)`
  text-decoration: none;
  color: #676767;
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
const DarkMode = styled.div`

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
  color: #676767;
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
