import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import automationLogo from '../../image/product/servicePage/automationLogo.png'
import checkMark from '../../image/product/servicePage/checkMark.svg'

const AutomationPage = () => {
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
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Автоматизация бизнес-процессов любой сложности и направленности.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Увеличение эффективности работы и управляемости организации.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Оптимизация процессов производства, документооборота и продаж.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Повышение качества, достоверности и актуальность информации о работе компании.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Сокращение сроков доставки и обработки информации, принятия управленческих решений.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Программное обеспечение собственной уникальной разработки.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Интеграция под ключ и обучение персонала клиента.
            </SubTitle>
          </AdvantList>
        </MainText>
      </MainContent>
    </Container>
  )
}

export default AutomationPage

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