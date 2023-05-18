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
        <MainButton>
          <ButtonLink href='https://www.rusprofile.ru/id/10239926'>Публичная информация</ButtonLink>
        </MainButton>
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
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Опыт</SubTitle>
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
            title={"Разработка и создание архитектуры публичной государственной информационной системы с доступом через ЕСИА"}
          />
          <WorkBlockItem
            picture={product_3}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Реализация интеграционного слоя и выполнение подключения данных СМЭВ, ЕСИА, ФНС, банковских систем"}
          />
          <WorkBlockItem
            picture={product_4}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Выполнена подготовка требований и пакета документации для размещения тендера на создание ИТ-системы в интересах оператора одного из федеральных проектов"}
          />
          <WorkBlockItem
            picture={product_5}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Выполнен пилотный проект цифровизации взаимоотношений с поставщиками и клиентами в рамках реализации сельхоз продукции для крупного агрохолдинга"}
          />
          <WorkBlockItem
            picture={product_1}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Реализуется пилотный проект мониторинга качества зерна и маршрутизации автотранспорта при уборочных работах"}
          />
          <WorkBlockItem
            picture={product_2}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Выполняется проект по разработке портала поставщиков в интересах крупного ИТ-интегратора"}
          />
          <WorkBlockItem
            picture={product_3}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Выполнен первый этап создания прототипов сервисов «План цифровизации» и «План внедрения типового решения» для платформы Эффективность.рф"}
          />
          <WorkBlockItem
            picture={product_4}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Проект по налоговому мониторингу крупных налогоплательщиков по заказу ГНИВЦ и ФНС"}
          />
          <WorkBlockItem
            picture={product_5}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Проект по налоговому мониторингу крупных налогоплательщиков по заказу ГНИВЦ и ФНС"}
          />
          <WorkBlockItem
            picture={product_1}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Проект по разработке проекта перехода на системы VDI отечественного производства и разработке типового ИТ-ландшафта для внедрения систем VDI"}
          />
          <WorkBlockItem
            picture={product_2}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={"Проект автоматизации деятельности центра поддержки предпринимательства Нижегородской области"}
          />
          <WorkBlockItem
            picture={product_3}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={'Оказание услуг по развитию Автоматизированной системы электронных закупок (АСЭЗ) ПАО "Газпром"'}
          />
          <WorkBlockItem
            picture={product_4}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={'Разработка программного продукта "Трейдинг"'}
          />
          <WorkBlockItem
            picture={product_5}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={'Выполнение работ по разработке подсистем на условиях настоящего Договора и соответствующих Заказов'}
          />
          <WorkBlockItem
            picture={product_1}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={'Услуги по созданию, внедрению и сопровождению цифровой платформы для автоматизации процесса обмена информацией на основе российского программного обеспечения, в соответствии с техническим заданием'}
          />
          <WorkBlockItem
            picture={product_2}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={'Разработка (Доработка) прикладного программного обеспечения АИС "Налог-3" в части проведения налогового мониторинга, факторного анализа налоговой базы, прогнозирования налоговых поступлений, построения взаимосвязей, контроля по налогу на добычу полезных ископаемых и акцизам с учетом отраслевой специфики, управления рисками'}
          />
          <WorkBlockItem
            picture={product_3}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={'Работы по развитию первой очереди Цифровой Экосистемы в части разработки модуля "Информационной поддержки модели данных" прототипа подсистемы "НСИ ЦЭ"'}
          />
          <WorkBlockItem
            picture={product_4}
            // textMini={"Управление циклом создания продукта"}
            // why={"Почему мы?"}
            title={'Разработка MVP сервисов цифровой экосистемы сервисов "План цифровизации" и "План внедрения типового решения"'}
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
const MainButton = styled.div`
    display: flex;
    justify-content: center;
    
`;
const ButtonLink = styled.a`
    text-decoration: none;
    color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
    border-radius: 10px;
    
    padding: 10px 20px;
    border: 1px solid ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
    background-color: ${props => props.$isDarkTheme ? "#22272B" : "white"};
`;
