import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import consulLogo from '../../image/product/servicePage/consulLogo.png'
import checkMarkWhite from '../../image/product/servicePage/checkMarkWhite.svg'
import checkMarkGray from '../../image/product/servicePage/checkMarkGray.svg'
import AdvantListItem from '../productItems/AdvantListItem'
import { useContext } from 'react'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from '../../App'

const ConsultationPage = () => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Консультационные услуги в сфере IT</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={consulLogo} alt='logo' />
        </MainImg>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Фазы разработки программного обеспечения</MainTitle>
        </MainInfo>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            Ключевая цель IT-консалтинга состоит в оптимизации управления информационными ресурсами и процессами организациями.<br /><br />

            Эффективное и прозрачное управление процессами бизнеса не может происходить без детально настроенной и сконфигурированной IT-инфраструктуру. Налаживание информационной системы невозможно без качественного IT-консалтинга.<br /><br />

            ООО «Б5ГРУПП» предоставляет услуги IT-консалтинга для различных сфер бизнеса.
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Оценка эффективности расходуемого на ИТ-задачи бюджета (включает в себя анализ затрат на зарплаты специалистов, капитальных затрат (CAPEX) на оборудование (в год), переменных затрат (OPEX) на лицензии, подписки в сервисах, хостинги, сервера итд.)'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Оценка эффективности работы ИТ-отдела, а также общего уровеня подготовки кадров.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Определение места в инфраструктуре и бизнес-процессах, где ИТ-системы используются недостаточно эффективно, выработка рекомендаций по повышению эффективности, перераспределению нагрузки.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Оценка работы систем и процессов, которые обеспечивают безопасность данных компании.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Оценка рисков для информационных активов компании, определение методов минимизации этих рисков.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Разработка дорожных карт устранения проблем.'}
          />
        </MainText>
      </MainContent>
    </Container>
  )
}

export default observer(ConsultationPage)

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
const SubTitle = styled.div`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  text-align: justify;
  @media screen and (max-width: 415px) {
    font-size: 14px;
    line-height: 21.72px;
    text-align: left;
  }
`;
