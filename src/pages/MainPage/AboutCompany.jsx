import React from 'react'
import styled from 'styled-components'
import mainPicture from '../../image/aboutCompany/mainPicture.png'
import mini_1 from '../../image/aboutCompany/mini_1.png'
import mini_2 from '../../image/aboutCompany/mini_2.png'
import mini_3 from '../../image/aboutCompany/mini_3.png'
import product_1 from '../../image/aboutCompany/product_1.png'
import product_2 from '../../image/aboutCompany/product_2.png'
import product_3 from '../../image/aboutCompany/product_3.png'
import product_4 from '../../image/aboutCompany/product_4.png'
import product_5 from '../../image/aboutCompany/product_5.png'
import AdvantItem from '../CompanyBlock/AdvantItem'
import WorkBlockItem from '../CompanyBlock/WorkBlockItem'
import Container from '../../components/container/Container'
import { useContext } from 'react'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from '../../App'

const AboutCompany = () => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <MainInfo>
        <MainTitle>
          <Title $isDarkTheme={SiteStore.CheckDarkMode()}>О компании</Title>
        </MainTitle>
        <MainImg>
          <Img src={mainPicture} alt='logo' />
        </MainImg>
        <MainText>
          <AboutTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            ООО "Б5Групп" — компания, созданная друзьями-программистами в конце 2015 года. Изначально, как все подобные начинания, это была компания 1 проекта, который был успешно реализован и компания просто была "до лучших времен". В реестре аккредитованных ИТ-компаний ООО "Б5Групп" числится с 2016 года, внесена в реестр МСП.
          </AboutTitle>
          <AboutTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            Весной 2022 года компания провела аудит своего состояния, провела найм персонала и вышла на рынок ИТ-услуг.
          </AboutTitle>
        </MainText>
      </MainInfo>
      <AdvantBlock>
        <MainTitle>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Чем мы можем быть вам полезны</SubTitle>
        </MainTitle>
        <MainAdvant>
          <AdvantItem
            picture={mini_1}
            title={"Подготовка требований для заказа ИТ-услуг"}
            why={"Почему мы?"}
            subtitle={'Проанализируем потребности, существующие "боли" бизнес-подразделений, поможем сформировать четкие требования для старта ИТ-проекта.'}
          />
          <AdvantItem
            picture={mini_2}
            title={"Автоматизируем процессы"}
            why={"Почему мы?"}
            subtitle={"Усовершенствуем ваши бизнес-процессы, порекомендуем оптимальные инструменты их автоматизации."}
          />
          <AdvantItem
            picture={mini_3}
            title={"Автоматизируем процессы"}
            why={"Почему мы?"}
            subtitle={"Усовершенствуем ваши бизнес-процессы, порекомендуем оптимальные инструменты их автоматизации."}
          />
        </MainAdvant>
        <AdvantEnd>
          <AboutTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            В нашей компании работают высоко квалифицированные ИТ-эксперты, имеющие опыт в реализации как проектов федерального уровня по автоматизации госорганов, так и адаптации решений для малого и среднего бизнеса. Мы понимаем разницу в потребностях клиентов и готовы предложить свой опыт для получения максимального эффекта от каждого рубля произведенных инвестиций в ИТ.
          </AboutTitle>
          <AboutTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            В нашем портфолио есть проекты для крупных промышленных предприятий и маленьких компаний. Мы одинаково ответственно относимся ко всем нашим клиентам, понимая их потребности.
          </AboutTitle>
        </AdvantEnd>
      </AdvantBlock>
      <WorkBlock>
        <MainTitle>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Что уже сделано</SubTitle>
        </MainTitle>
        <MainWork>
          <WorkBlockItem
            picture={product_1}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Реализована система контроля усталости водителя для МосгорТранс"}
          />
          <WorkBlockItem
            picture={product_2}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Сопровождение проекта федерального уровня для крупного ИТ-интегратора."}
          />
          <WorkBlockItem
            picture={product_3}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Подготовка требований и пакета документации для размещения тендера на создание ИТ-системы."}
          />
          <WorkBlockItem
            picture={product_4}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Пилотный проект для крупного агрохолдинга по управлению собственным и арендованным земельным фондом."}
          />
          <WorkBlockItem
            picture={product_5}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"И многие другие большие, малые - но все интересные проекты"}
          />
        </MainWork>
      </WorkBlock>


    </Container>

  )
}

export default observer(AboutCompany)

const MainInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  
  
`;

const MainTitle = styled.div`

`;

const Title = styled.span`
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
  @media screen and (max-height: 415px){
    min-width: 0;
      max-width: 100%;
      object-fit: cover;
      min-height:280px;
  }
`;
const MainText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 980px;
  
`;
const AboutTitle = styled.div`
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  text-align: justify;
  @media screen and (max-width: 415px) {
    font-size: 14px;
    text-align: left;
  }
`;
const AdvantBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  
`;
const SubTitle = styled.span`
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 18px;
  line-height: 28px;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
`;
const MainAdvant = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  
`;
const AdvantEnd = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 980px;
  
`;
const WorkBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 980px;
`;
const MainWork = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  @media screen and (max-height: 415px) {
    flex-wrap: nowrap;
    flex-direction: column;
  }
`;

