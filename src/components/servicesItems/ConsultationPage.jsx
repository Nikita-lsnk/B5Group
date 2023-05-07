import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import consulLogo from '../../image/product/servicePage/consulLogo.png'
import checkMark from '../../image/product/servicePage/checkMark.svg'
import AdvantListItem from '../productItems/AdvantListItem'

const ConsultationPage = () => {
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle>Консультационные услуги в сфере IT</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={consulLogo} alt='logo' />
        </MainImg>
        <MainInfo>
          <MainTitle>Фазы разработки программного обеспечения</MainTitle>
        </MainInfo>
        <MainText>
          <SubTitle>
            Ключевая цель IT-консалтинга состоит в оптимизации управления информационными ресурсами и процессами организациями.<br /><br />

            Эффективное и прозрачное управление процессами бизнеса не может происходить без детально настроенной и сконфигурированной IT-инфраструктуру. Налаживание информационной системы невозможно без качественного IT-консалтинга.<br /><br />

            ООО «Б5ГРУПП» предоставляет услуги IT-консалтинга для различных сфер бизнеса.
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantListItem
            picture={checkMark}
            subtitle={'Оценка эффективности расходуемого на ИТ-задачи бюджета (включает в себя анализ затрат на зарплаты специалистов, капитальных затрат (CAPEX) на оборудование (в год), переменных затрат (OPEX) на лицензии, подписки в сервисах, хостинги, сервера итд.)'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'Оценка эффективности работы ИТ-отдела, а также общего уровеня подготовки кадров.'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'Определение места в инфраструктуре и бизнес-процессах, где ИТ-системы используются недостаточно эффективно, выработка рекомендаций по повышению эффективности, перераспределению нагрузки.'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'Оценка работы систем и процессов, которые обеспечивают безопасность данных компании.'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'Оценка рисков для информационных активов компании, определение методов минимизации этих рисков.'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'Разработка дорожных карт устранения проблем.'}
          />
          
        </MainText>
      </MainContent>
    </Container>
  )
}

export default ConsultationPage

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
`;
const MainImg = styled.div`

`;
const Img = styled.img`
  border-radius: 20px;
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
  color: var(--gray_color);
  text-align: justify;
`;
const AdvantList = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  
`;
const AdvImg = styled.img`

`;