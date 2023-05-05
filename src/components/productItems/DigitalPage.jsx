import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import digitalLogo from '../../image/product/productPage/digitalLogo.png'
import dtpMark from '../../image/product/productPage/dtpMark.svg'
import dtiMark from '../../image/product/productPage/dtiMark.svg'
import dtaMark from '../../image/product/productPage/dtaMark.svg'
import checkMark from '../../image/product/productPage/checkMark.svg'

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
          <AdvantList>
            <AdvImg src={dtpMark} alt='mark' />
            <SubTitle>
              DTP – это прототип, который представляет из себя виртуальный аналог оригинального объекта, содержащий всю необходимую информацию.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={dtiMark} alt='mark' />
            <SubTitle>
              DTI – это экземпляр, который работает вместе с реальным объектом и содержит в себе информацию о каждой характеристике, а также об использовании физического объекта.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={dtaMark} alt='mark' />
            <SubTitle>
              DTA – это агрегированный двойник, который является некой системой из цифровых двойников и оригиналов. Управление сведениями и обмен ими внутри происходит из единого центра..
            </SubTitle>
          </AdvantList>
        </MainText>
        <MainText>
          <SubTitle>
            Пять процентов – это приемлемая погрешность между деятельностью оригинала и двойника. Цифровой двойник помогает решить следующие задачи:
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              быстрое проведение тестового запуска процедуры или же конкретной производственной цепочки
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              обнаружение различных уязвимостей и неисправностей до момента запуска производства или поступления объекта в использование
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              увеличение показателей эффективности систем или же процессов, а также отслеживание всех сбоев до запуска
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              уменьшение финансовых рисков
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              увеличение доходности и конкурентоспособности бизнеса
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              построение длительных прогнозов и планирование развития организации или же продукта на несколько лет вперед
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              увеличение лояльности покупателей при помощи четких прогнозов спроса, а также потребительских характеристик продукта
            </SubTitle>
          </AdvantList>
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
