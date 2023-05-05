import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import createLogo from '../../image/product/servicePage/createLogo.png'
import checkMark from '../../image/product/servicePage/checkMark.svg'

const CreateProductPage = () => {
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle>Управление циклом создания продукта</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={createLogo} alt='logo' />
        </MainImg>
        <MainText>
          <SubTitle>
            Разработка и развитие какого-либо продукта осуществляется последовательно, проходя через несколько этапов, некоторые из которых идут параллельно.
          </SubTitle>
        </MainText>
        <MainInfo>
          <MainTitle>Что входит в жизненный цикл</MainTitle>
        </MainInfo>
        <MainText>
          <SubTitle>
            Под жизненным циклом понимается условная схема, в которую входят этапы создания ПО:
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Сбор и анализ требований к программному продукту.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Разработка документации для всех требований к продукту.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Разработка дизайна продукта.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Разработка программного обеспечения.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Прохождение различных тестов.
            </SubTitle>
          </AdvantList>
          <AdvantList>
            <AdvImg src={checkMark} alt='mark' />
            <SubTitle>
              Ввод в эксплуатацию и поддержка ПО.
            </SubTitle>
          </AdvantList>
        </MainText>
        <MainText>
          <SubTitle>
            ООО «Б5ГРУПП» осуществляет проекты по созданию и развитию оригинального ПО различного класса, которое позволяет полностью или же частично автоматизировать процессы бизнеса организации любого масштаба.<br/><br/>

            Охват всего жизненного цикла разработки сложных IT-решений с большим количеством функциональных возможностей происходит в короткие сроки благодаря технологической базе компании и высочайшей квалификации работников, имеющих богатый опыт в разработке программного обеспечения.<br/><br/>

            Все проекты направлены на улучшение производительности, снижение издержек и получение возможностей увеличения доходности бизнеса наших заказчиков.
          </SubTitle>
        </MainText>
      </MainContent>
    </Container>
  )
}

export default CreateProductPage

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