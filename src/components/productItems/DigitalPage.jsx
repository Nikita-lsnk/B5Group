import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import digitalLogo from '../../image/product/productPage/digitalLogo.png'
import dtpMarkWhite from '../../image/product/productPage/dtpMarkWhite.svg'
import dtpMarkGray from '../../image/product/productPage/dtpMarkGray.svg'
import dtiMarkWhite from '../../image/product/productPage/dtiMarkWhite.svg'
import dtiMarkGray from '../../image/product/productPage/dtiMarkGray.svg'
import dtaMarkWhite from '../../image/product/productPage/dtaMarkWhite.svg'
import dtaMarkGray from '../../image/product/productPage/dtaMarkGray.svg'
import checkMarkWhite from '../../image/product/productPage/checkMarkWhite.svg'
import checkMarkGray from '../../image/product/productPage/checkMarkGray.svg'
import AdvantListItem from './AdvantListItem'
import { usePersistentStore } from "../../store/RootStore";
import { useContext } from 'react'
import { observer } from 'mobx-react-lite'
// import { DarkModeContext } from '../../App'

const DigitalPage = () => {
  const { SiteStore } = usePersistentStore();
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Цифровой двойник</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={digitalLogo} alt='logo' />
        </MainImg>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            Под цифровым двойником понимается особая модель виртуального типа системы, пользователей или процессов. Такая модель в точности повторяет процессы оригинала, а также имеет синхронизацию.<br />
            Они подразделяются на следующие виды:
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? dtpMarkGray : dtpMarkWhite}
            subtitle={'DTP – это прототип, который представляет из себя виртуальный аналог оригинального объекта, содержащий всю необходимую информацию.'}
          />
          <AdvantListItem
            picture={ SiteStore.CheckDarkMode()? dtiMarkGray: dtiMarkWhite }
            subtitle={'DTI – это экземпляр, который работает вместе с реальным объектом и содержит в себе информацию о каждой характеристике, а также об использовании физического объекта.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? dtaMarkGray : dtaMarkWhite}
            subtitle={'DTA – это агрегированный двойник, который является некой системой из цифровых двойников и оригиналов. Управление сведениями и обмен ими внутри происходит из единого центра.'}
          />
        </MainText>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            Пять процентов – это приемлемая погрешность между деятельностью оригинала и двойника. Цифровой двойник помогает решить следующие задачи:
          </SubTitle>
        </MainText>
        <MainText>
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'быстрое проведение тестового запуска процедуры или же конкретной производственной цепочки'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'обнаружение различных уязвимостей и неисправностей до момента запуска производства или поступления объекта в использование'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'увеличение показателей эффективности систем или же процессов, а также отслеживание всех сбоев до запуска'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'уменьшение финансовых рисков'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'увеличение доходности и конкурентоспособности бизнеса'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'построение длительных прогнозов и планирование развития организации или же продукта на несколько лет вперед'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'увеличение лояльности покупателей при помощи четких прогнозов спроса, а также потребительских характеристик продукта'}
          />

        </MainText>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            ООО «Б5ГРУПП» предоставляет услуги, связанные с цифровыми двойниками, для различных сфер бизнеса.
          </SubTitle>
        </MainText>
      </MainContent>
    </Container>
  )
}

export default observer(DigitalPage)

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
  width: 100%;
  @media screen and (max-width: 1375px) {
    max-width: 100%;
    width: 100%;
  }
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

