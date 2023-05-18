import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import automationLogo from '../../image/product/servicePage/automationLogo.png'
import checkMarkWhite from '../../image/product/servicePage/checkMarkWhite.svg'
import checkMarkGray from '../../image/product/servicePage/checkMarkGray.svg'
import AdvantListItem from '../productItems/AdvantListItem'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
import { useContext } from 'react'
// import { DarkModeContext } from '../../App'

const AutomationPage = () => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle>Автоматизации бизнес процессов</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={automationLogo} alt='logo' />
        </MainImg>
        <MainText>
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Автоматизация бизнес-процессов любой сложности и направленности.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Увеличение эффективности работы и управляемости организации.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Оптимизация процессов производства, документооборота и продаж.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Повышение качества, достоверности и актуальность информации о работе компании.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Сокращение сроков доставки и обработки информации, принятия управленческих решений.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Программное обеспечение собственной уникальной разработки.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Интеграция под ключ и обучение персонала клиента.'}
          />
        </MainText>
      </MainContent>
    </Container>
  )
}

export default observer(AutomationPage)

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
  color: var(--gray_color);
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
