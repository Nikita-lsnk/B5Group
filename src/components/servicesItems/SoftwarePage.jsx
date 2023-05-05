import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import softwareLogo from '../../image/product/servicePage/softwareLogo.png'
import checkMark from '../../image/product/servicePage/checkMark.svg'

const SoftwarePage = () => {
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle>Разработка заказного ПО</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={softwareLogo} alt='logo' />
        </MainImg>
        <MainInfo>
          <MainTitle>Фазы разработки программного обеспечения</MainTitle>
        </MainInfo>
        <MainText>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Постановка задачи (стадия «Техническое задание»)
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Анализ требований и разработка спецификаций (стадия «Эскизный проект»)
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Проектирование (стадия «Технический проект»)
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Реализация (стадия «Рабочий проект»)
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Внедрение и эксплуатация (стадия «Внедрение»)
            </SubTitle>
          </AdvantList>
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