import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import createLogo from '../../image/product/servicePage/createLogo.png'
import checkMarkWhite from '../../image/product/servicePage/checkMarkWhite.svg'
import checkMarkGray from '../../image/product/servicePage/checkMarkGray.svg'
import AdvantListItem from '../productItems/AdvantListItem'
import { useContext } from 'react'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from '../../App'

const CreateProductPage = () => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Управление циклом создания продукта</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={createLogo} alt='logo' />
        </MainImg>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            Разработка и развитие какого-либо продукта осуществляется последовательно, проходя через несколько этапов, некоторые из которых идут параллельно.
          </SubTitle>
        </MainText>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Что входит в жизненный цикл</MainTitle>
        </MainInfo>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            Под жизненным циклом понимается условная схема, в которую входят этапы создания ПО:
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Сбор и анализ требований к программному продукту.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Разработка документации для всех требований к продукту.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Разработка дизайна продукта.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Разработка программного обеспечения.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Прохождение различных тестов.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite }
            subtitle={'Ввод в эксплуатацию и поддержка ПО.'}
          />

        </MainText>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            ООО «Б5ГРУПП» осуществляет проекты по созданию и развитию оригинального ПО различного класса, которое позволяет полностью или же частично автоматизировать процессы бизнеса организации любого масштаба.<br /><br />

            Охват всего жизненного цикла разработки сложных IT-решений с большим количеством функциональных возможностей происходит в короткие сроки благодаря технологической базе компании и высочайшей квалификации работников, имеющих богатый опыт в разработке программного обеспечения.<br /><br />

            Все проекты направлены на улучшение производительности, снижение издержек и получение возможностей увеличения доходности бизнеса наших заказчиков.
          </SubTitle>
        </MainText>
      </MainContent>
    </Container>
  )
}

export default observer(CreateProductPage)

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
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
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
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#000"};
  text-align: justify;
  @media screen and (max-width: 415px) {
    font-size: 14px;
    line-height: 21.72px;
    text-align: left;
  }
`;