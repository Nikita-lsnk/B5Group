import React from 'react'
import Container from '../container/Container'
import styled from 'styled-components'
import dataLogo from '../../image/product/productPage/dataLogo.png'
import checkMarkWhite from '../../image/product/productPage/checkMarkWhite.svg'
import checkMarkGray from '../../image/product/productPage/checkMarkGray.svg'
import { usePersistentStore } from "../../store/RootStore";
import AdvantListItem from './AdvantListItem'
import { useContext } from 'react'
import { observer } from 'mobx-react-lite'
// import { DarkModeContext } from '../../App'


const DataPage = () => {
  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Система преобразования и хранения данных</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={dataLogo} alt='logo' />
        </MainImg>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            В современном мире сбор, накопление, хранение, обработка и консолидация данных являются основополагающими кирпичиками в фундаменте успешного бизнеса. Массивы качественных разнородных данных помогают принимать стратегически верные решения и прогнозировать развитие предприятия как в краткосрочной, так и в долгосрочной перспективе.<br /><br />

            Бесценным инструментом обработки данных являются ETL-системы (Extract Transform Load). Это системы корпоративного класса, которые, как следует из аббревиатуры, из любого количества разных корпоративных источников извлекают, трансформируют и загружают данные в хранилища (DWH – Data warehouse) и на витрины данных (Data marts). В дальнейшем консистентные данные в хранилищах и на витринах могут использоваться для разного рода аналитики и как источники качественных входных данных для всех корпоративных информационных систем.<br /><br />

            ООО «Б5ГРУПП» предоставляет услуги по разработке и внедрению ETL-систем для вашего бизнеса.
          </SubTitle>
        </MainText>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Преимущества</MainTitle>
        </MainInfo>
        <MainText>
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Подготовка требований для заказа ИТ-услуг. Проанализируем потребности, существующие "боли" бизнес-подразделений, поможем сформировать четкие требования для старта ИТ-проекта.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Автоматизируем процессы. Усовершенствуем ваши бизнес-процессы, порекомендуем оптимальные инструменты их автоматизации.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Выполним или сопроводим проект внедрения. Окажем поддержку в контроле хода работ по ИТ-проектам, совместно с Вашим ИТ-подразделением проведем приемку работ подрядчика, проверим соответствие результата изначально поставленной задаче.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'В нашей компании работают высококвалифицированные ИТ-эксперты, имеющие опыт в реализации как проектов федерального уровня по автоматизации госорганов, так и адаптации решений для малого и среднего бизнеса. Мы понимаем разницу в потребностях клиентов и готовы предложить свой опыт для получения максимального эффекта от каждого рубля произведенных инвестиций в ИТ.'}
          />
          <AdvantListItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'В нашем портфолио есть проекты для крупных промышленных предприятий и маленьких компаний. Мы одинаково ответственно относимся ко всем нашим клиентам, понимая их потребности.'}
          />
          
        </MainText>
      </MainContent>

    </Container>
  )
}

export default observer(DataPage)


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
    @media screen and (max-width: 1375px) {
      width:100%;
  }
`;
const MainText = styled.div`
  max-width: 980px;
  display: flex;
  flex-direction:column;
  gap:16px;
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

