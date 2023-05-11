import React from 'react'
import LogoMobileWhiteImg from '../../image/header/MainLogoMobileWhite.svg'
import LogoMobileGrayImg from '../../image/header/MainLogoMobileGray.svg'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import DarkMode from '../darkTheme/DarkMode'
import { DarkModeContext } from '../../App'
import { useContext } from 'react'
import Container from '../container/Container'

const HeaderMobile = () => {
  const { isDarkTheme } = useContext(DarkModeContext);
  return (

    <ContainerHeaderMobile>
      <WrapperHeaderMobile $isDarkTheme={isDarkTheme}>
        <MainLogoMobileLink to="/">
          <MainLogoMobile src={isDarkTheme ? LogoMobileWhiteImg : LogoMobileGrayImg} alt="Лого" />
        </MainLogoMobileLink>
        <BurgerBtn>

        </BurgerBtn>
      </WrapperHeaderMobile>
    </ContainerHeaderMobile>

  )
}

export default HeaderMobile

const BurgerBtn = styled.div`
  width:10px;
  height:10px;
  background-color: red;
  align-self:center;
`;

const MainLogoMobileLink = styled(Link)`

`;

const MainLogoMobile = styled.img`

`;

const WrapperHeaderMobile = styled.div`
  display: flex;
  justify-content: space-between;
  max-width:380px;
  width:100%;


`;
const ContainerHeaderMobile = styled.div`
  width:100%;
  padding-top:24px ;
  padding-left:16px ;

  display:none;
      @media (max-width: 415px) { 
        display:flex;
    }
`;