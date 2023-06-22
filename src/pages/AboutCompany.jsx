import React from 'react'
import styled from 'styled-components'
import logoWhite from '../image/aboutCompany/logoWhite.png'
import logoDark from '../image/aboutCompany/logoDark.png'
import advant1 from '../image/aboutCompany/advant1.png'
import advant2 from '../image/aboutCompany/advant2.png'
import advant3 from '../image/aboutCompany/advant3.png'
import exp1 from '../image/aboutCompany/exp1.png'
import exp2 from '../image/aboutCompany/exp2.png'
import exp3 from '../image/aboutCompany/exp3.png'
import exp4 from '../image/aboutCompany/exp4.png'
import exp5 from '../image/aboutCompany/exp5.png'
import exp6 from '../image/aboutCompany/exp6.png'
import exp7 from '../image/aboutCompany/exp7.png'
import exp8 from '../image/aboutCompany/exp8.png'
import exp9 from '../image/aboutCompany/exp9.png'
import exp10 from '../image/aboutCompany/exp10.png'
import exp11 from '../image/aboutCompany/exp11.png'
import exp from '../image/stackrus/exp.png'
import AdvantItem from './CompanyBlock/AdvantItem'
import WorkBlockItem from './CompanyBlock/WorkBlockItem'
import Container from '../components/container/Container'
import { useContext } from 'react'
import { usePersistentStore } from "../store/RootStore";
import { observer } from 'mobx-react-lite';
import WorkStackItem from './CompanyBlock/WorkStackItem'

const data = {
  title: "Политика конфиденциальности",
  data: [
    
    {
      picture: exp1,
      text: "Реализована система контроля усталости водителя для МосгорТранс"
    },
    {
      picture: exp2,
      text: "Разработка и создание архитектуры публичной государственной информационной системы с доступом через ЕСИА"
    },
    {
      picture: exp3,
      text: "Реализация интеграционного слоя и выполнение подключения данных СМЭВ, ЕСИА, ФНС, банковских систем"
    },
    {
      picture: exp4,
      text: "Выполнена подготовка требований и пакета документации для размещения тендера на создание ИТ-системы в интересах оператора одного из федеральных проектов"
    },
    {
      picture: exp5,
      text: "Выполнен пилотный проект цифровизации взаимоотношений с поставщиками и клиентами в рамках реализации сельхоз продукции для крупного агрохолдинга"
    },
    {
      picture: exp6,
      text: "Реализуется пилотный проект мониторинга качества зерна и маршрутизации автотранспорта при уборочных работах"
    },
    {
      picture: exp7,
      text: "Выполняется проект по разработке портала поставщиков в интересах крупного ИТ-интегратора"
    },
    {
      picture: exp8,
      text: "Выполнен первый этап создания прототипов сервисов «План цифровизации» и «План внедрения типового решения» для платформы Эффективность.рф"
    },
    {
      picture: exp9,
      text: "Проект по налоговому мониторингу крупных налогоплательщиков по заказу ГНИВЦ и ФНС"
    },

    {
      picture: exp11,
      text: "Проект по разработке проекта перехода на системы VDI отечественного производства и разработке типового ИТ-ландшафта для внедрения систем VDI"
    },
    {
      picture: exp1,
      text: "Проект автоматизации деятельности центра поддержки предпринимательства Нижегородской области"
    },
    // {
    //   picture: exp2,
    //   text: 'Оказание услуг по развитию Автоматизированной системы электронных закупок (АСЭЗ) ПАО "Газпром"'
    // },
    {
      picture: exp3,
      text: 'Выполнение работ по Разработке программного продукта "Трейдинг"'
    },
    {
      picture: exp4,
      text: 'Выполнение работ по разработке подсистем на условиях настоящего Договора и соответствующих Заказов'
    },
    {
      picture: exp5,
      text: 'Услуги по созданию, внедрению и сопровождению цифровой платформы для автоматизации процесса обмена информацией на основе российского программного обеспечения, в соответствии с техническим заданием'
    },
    {
      picture: exp6,
      text: 'Разработка (Доработка) прикладного программного обеспечения АИС "Налог-3" в части проведения налогового мониторинга, факторного анализа налоговой базы, прогнозирования налоговых поступлений, построения взаимосвязей, контроля по налогу на добычу полезных ископаемых и акцизам с учетом отраслевой специфики, управления рисками'
    },
    {
      picture: exp7,
      text: 'Работы по развитию первой очереди Цифровой Экосистемы в части разработки модуля "Информационной поддержки модели данных" прототипа подсистемы "НСИ ЦЭ"'
    },
    {
      picture: exp8,
      text: 'Разработка MVP сервисов цифровой экосистемы сервисов "План цифровизации" и "План внедрения типового решения"'
    }
  ]
}

const AboutCompany = () => {

  const { SiteStore } = usePersistentStore();
  return (
    <Container>
      <MainInfo>
        <MainTitle>
          <Title $isDarkTheme={SiteStore.CheckDarkMode()}>О компании</Title>
          <MainButtonTitle>
            <ButtonLink href='https://www.rusprofile.ru/id/10239926' target="_blank">Публичная информация</ButtonLink>
          </MainButtonTitle>
        </MainTitle>
        <MainImg>
          <Img src={SiteStore.CheckDarkMode() ? logoDark : logoWhite} alt='logo' />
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
          <ButtonLink href='https://www.rusprofile.ru/id/10239926' target="_blank">Публичная информация</ButtonLink>
        </MainButton>
      </MainInfo>
      <AdvantBlock>
        <MainTitle>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Чем мы можем быть вам полезны</SubTitle>
        </MainTitle>
        <MainAdvant>
          <AdvantItem
            picture={advant1}
            title={"Подготовка требований для заказа ИТ-услуг"}
            why={"Почему мы?"}
            subtitle={'Проанализируем потребности, существующие "боли" бизнес-подразделений, поможем сформировать четкие требования для старта ИТ-проекта.'}
          />
          <AdvantItem
            picture={advant2}
            title={"Автоматизируем процессы"}
            why={"Почему мы?"}
            subtitle={"Усовершенствуем ваши бизнес-процессы, порекомендуем оптимальные инструменты их автоматизации."}
          />
          <AdvantItem
            picture={advant3}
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
          
          <WorkStackItem
            picture={"https://res.cloudinary.com/dmxoqnqsu/image/upload/v1687421927/exp_ink7rs.png"}
          />

           
          {
            data.data.map((e) => (
              <WorkBlockItem
                picture={e.picture}
                title={e.text}
              />
            ))
          }

        </MainWork>
      </WorkBlock>


    </Container>

  )
}

export default observer(AboutCompany)

const WorkBlockItemStack = styled.div`
  
`;


const MainInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  
  
`;

const MainTitle = styled.div`
  display: flex;
  justify-content: space-between;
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
  max-width: 100%;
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
    display: none;
    @media screen and (max-width: 1375px) {
      display:flex;
      justify-content: center;
    }   
`;
const MainButtonTitle = styled.div`
    display:flex;
    justify-content: center;
    margin-right: 20px;
    @media screen and (max-width: 1375px) {
      display:none;
    }   
`;
const ButtonLink = styled.a`
    text-decoration: none;
    color: #FFFFFF;
    border-radius: 4px;
    border: none;
    padding: 7px 16px;
    background-color: #3672F8;
    :hover,:focus{
      background-color: #88ACFF;
    }
`;


