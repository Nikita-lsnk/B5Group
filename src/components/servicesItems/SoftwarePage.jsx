import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import softwareLogo from '../../image/product/servicePage/softwareLogo.png'
import checkMark from '../../image/product/servicePage/checkMark.svg'
import AdvantListItem from '../productItems/AdvantListItem'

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
          <AdvantListItem
            picture={checkMark}
            subtitle={'Постановка задачи (стадия «Техническое задание»)'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'Анализ требований и разработка спецификаций (стадия «Эскизный проект»)'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'Проектирование (стадия «Технический проект»)'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'Реализация (стадия «Рабочий проект»)'}
          />
          <AdvantListItem
            picture={checkMark}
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