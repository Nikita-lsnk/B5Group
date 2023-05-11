import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import softwareLogo from '../../image/product/servicePage/softwareLogo.png'
import checkMarkWhite from '../../image/product/servicePage/checkMarkWhite.svg'
import checkMarkGray from '../../image/product/servicePage/checkMarkGray.svg'
import AdvantListItem from '../productItems/AdvantListItem'
import { useContext } from 'react'
import { DarkModeContext } from '../../App'

const SoftwarePage = () => {
  const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle $isDarkTheme={isDarkTheme}>Разработка заказного ПО</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={softwareLogo} alt='logo' />
        </MainImg>
        <MainInfo>
          <MainTitle $isDarkTheme={isDarkTheme}>Фазы разработки программного обеспечения</MainTitle>
        </MainInfo>
        <MainText>
          <AdvantListItem
            picture={isDarkTheme ? checkMarkGray : checkMarkWhite}
            subtitle={'Постановка задачи (стадия «Техническое задание»)'}
          />
          <AdvantListItem
            picture={isDarkTheme ? checkMarkGray : checkMarkWhite}
            subtitle={'Анализ требований и разработка спецификаций (стадия «Эскизный проект»)'}
          />
          <AdvantListItem
            picture={isDarkTheme ? checkMarkGray : checkMarkWhite}
            subtitle={'Проектирование (стадия «Технический проект»)'}
          />
          <AdvantListItem
            picture={isDarkTheme ? checkMarkGray : checkMarkWhite}
            subtitle={'Реализация (стадия «Рабочий проект»)'}
          />
          <AdvantListItem
            picture={isDarkTheme ? checkMarkGray : checkMarkWhite}
            subtitle={'Внедрение и эксплуатация (стадия «Внедрение»)'}
          />

        </MainText>
      </MainContent>
    </Container>
  )
}

export default SoftwarePage

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;
const MainInfo = styled.div`

`;
const MainTitle = styled.span`
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 24px;
  line-height: 31.2px; 
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  @media screen and (max-width: 415px) {
    font-size: 20px;
    line-height: 31.03px;
  }
`;
const MainImg = styled.div`
  @media screen and (max-width: 415px) {
    display: flex;
    align-items: center;
    width: calc(100% - 0px);
  }
`;
const Img = styled.img`
  border-radius: 20px;
  @media screen and (max-width: 415px) {
    width: 100%;
    height: 200px;
  }
`;
const MainText = styled.div`
  max-width: 980px;
  display: flex;
  flex-direction:column;
  gap: 16px;
`;
