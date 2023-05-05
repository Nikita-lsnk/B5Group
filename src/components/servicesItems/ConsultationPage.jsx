import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import consulLogo from '../../image/product/servicePage/consulLogo.png'
import checkMark from '../../image/product/servicePage/checkMark.svg'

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
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Оценка эффективности расходуемого на ИТ-задачи бюджета (включает в себя анализ затрат на зарплаты специалистов, капитальных затрат (CAPEX) на оборудование (в год), переменных затрат (OPEX) на лицензии, подписки в сервисах, хостинги, сервера итд.)
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Оценка эффективности работы ИТ-отдела, а также общего уровеня подготовки кадров.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Определение места в инфраструктуре и бизнес-процессах, где ИТ-системы используются недостаточно эффективно, выработка рекомендаций по повышению эффективности, перераспределению нагрузки.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Оценка работы систем и процессов, которые обеспечивают безопасность данных компании.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Оценка рисков для информационных активов компании, определение методов минимизации этих рисков.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Разработка дорожных карт устранения проблем.
            </SubTitle>
          </AdvantList>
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
`;
const MainImg = styled.div`

`;
const Img = styled.img`
  border-radius: 20px;
`;
const MainText = styled.div`
  max-width: 980px;
`;
const SubTitle = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  color: #000000;
`;
const AdvantList = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  
`;
const AdvImg = styled.img`

`;