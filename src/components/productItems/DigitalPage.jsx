import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import digitalLogo from '../../image/product/productPage/digitalLogo.png'
import dtpMark from '../../image/product/productPage/dtpMark.svg'
import dtiMark from '../../image/product/productPage/dtiMark.svg'
import dtaMark from '../../image/product/productPage/dtaMark.svg'
import checkMark from '../../image/product/productPage/checkMark.svg'
import AdvantListItem from './AdvantListItem'

const DigitalPage = () => {
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle>Цифровой двойник</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={digitalLogo} alt='logo' />
        </MainImg>
        <MainText>
          <SubTitle>
            Под цифровым двойником понимается особая модель виртуального типа системы, пользователей или процессов. Такая модель в точности повторяет процессы оригинала, а также имеет синхронизацию.<br />
            Они подразделяются на следующие виды:
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantListItem
            picture={dtpMark}
            subtitle={'DTP – это прототип, который представляет из себя виртуальный аналог оригинального объекта, содержащий всю необходимую информацию.'}
          />
          <AdvantListItem
            picture={dtiMark}
            subtitle={'DTI – это экземпляр, который работает вместе с реальным объектом и содержит в себе информацию о каждой характеристике, а также об использовании физического объекта.'}
          />
          <AdvantListItem
            picture={dtaMark}
            subtitle={'DTA – это агрегированный двойник, который является некой системой из цифровых двойников и оригиналов. Управление сведениями и обмен ими внутри происходит из единого центра.'}
          />
        </MainText>
        <MainText>
          <SubTitle>
            Пять процентов – это приемлемая погрешность между деятельностью оригинала и двойника. Цифровой двойник помогает решить следующие задачи:
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantListItem
            picture={checkMark}
            subtitle={'быстрое проведение тестового запуска процедуры или же конкретной производственной цепочки'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'обнаружение различных уязвимостей и неисправностей до момента запуска производства или поступления объекта в использование'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'увеличение показателей эффективности систем или же процессов, а также отслеживание всех сбоев до запуска'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'уменьшение финансовых рисков'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'увеличение доходности и конкурентоспособности бизнеса'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'построение длительных прогнозов и планирование развития организации или же продукта на несколько лет вперед'}
          />
          <AdvantListItem
            picture={checkMark}
            subtitle={'увеличение лояльности покупателей при помощи четких прогнозов спроса, а также потребительских характеристик продукта'}
          />
          
        </MainText>
        <MainText>
          <SubTitle>
            ООО «Б5ГРУПП» предоставляет услуги, связанные с цифровыми двойниками, для различных сфер бизнеса.
          </SubTitle>
        </MainText>
      </MainContent>
    </Container>
  )
}

export default DigitalPage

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
  color:var(--gray_color);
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
  color: var(--black_color-white);
  text-align: justify;
`;

