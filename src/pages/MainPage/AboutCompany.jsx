import React from 'react'
import styled from 'styled-components'
import mainPicture from '../../image/aboutCompany/mainPicture.png'
import mini_1 from '../../image/aboutCompany/mini_1.png'
import mini_2 from '../../image/aboutCompany/mini_2.png'
import mini_3 from '../../image/aboutCompany/mini_3.png'
import product_1 from '../../image/aboutCompany/product_1.png'

const AboutCompany = () => {
  return (
    <Wrapper>
      <Container>
        <MainInfo>
          <MainTitle>
            <Title>О компании</Title>
          </MainTitle>
          <MainImg>
            <Img src={mainPicture} alt='logo'/>
          </MainImg>
          <MainText>
            <AboutTitle>
              ООО "Б5Групп" — компания, созданная друзьями-программистами в конце 2015 года. Изначально, как все подобные начинания, это была компания 1 проекта, который был успешно реализован и компания просто была "до лучших времен". В реестре аккредитованных ИТ-компаний ООО "Б5Групп" числится с 2016 года, внесена в реестр МСП.
            </AboutTitle>
            <AboutTitle>
              Весной 2022 года компания провела аудит своего состояния, провела найм персонала и вышла на рынок ИТ-услуг.
            </AboutTitle>
          </MainText>
        </MainInfo>
        <AdvantBlock>
          <MainTitle>
            <SubTitle>Чем мы можем быть вам полезны</SubTitle>
          </MainTitle>
          <MainAdvant>
            <AdvantList>
              <BlockLogo>
                <Img src={mini_1} alt='logo'/>
                <BlockText>Подготовка требований для заказа ИТ-услуг</BlockText>
              </BlockLogo>
              <AdvantInfo>
                <BlockWhy>Почему мы?</BlockWhy>
                <AdvantSubtitle>
                  Проанализируем потребности, существующие "боли" бизнес-подразделений, поможем сформировать четкие требования для старта ИТ-проекта.
                </AdvantSubtitle>
              </AdvantInfo>
            </AdvantList>
            <AdvantList>
              <BlockLogo>
                <Img src={mini_2} alt='logo'/>
                <BlockText>Автоматизируем процессы</BlockText>
              </BlockLogo>
              <AdvantInfo>
                <BlockWhy>Почему мы?</BlockWhy>
                <AdvantSubtitle>
                  Усовершенствуем ваши бизнес-процессы, порекомендуем оптимальные инструменты их автоматизации.
                </AdvantSubtitle>
              </AdvantInfo>
            </AdvantList>
            <AdvantList>
              <BlockLogo>
                <Img src={mini_3} alt='logo'/>
                <BlockText>Автоматизируем процессы</BlockText>
              </BlockLogo>
              <AdvantInfo>
                <BlockWhy>Почему мы?</BlockWhy>
                <AdvantSubtitle>
                  Усовершенствуем ваши бизнес-процессы, порекомендуем оптимальные инструменты их автоматизации.
                </AdvantSubtitle>
              </AdvantInfo>
            </AdvantList>
          </MainAdvant>
          <AdvantEnd>
            <AboutTitle>
              В нашей компании работают высоко квалифицированные ИТ-эксперты, имеющие опыт в реализации как проектов федерального уровня по автоматизации госорганов, так и адаптации решений для малого и среднего бизнеса. Мы понимаем разницу в потребностях клиентов и готовы предложить свой опыт для получения максимального эффекта от каждого рубля произведенных инвестиций в ИТ.
            </AboutTitle>
            <AboutTitle>
              В нашем портфолио есть проекты для крупных промышленных предприятий и маленьких компаний. Мы одинаково ответственно относимся ко всем нашим клиентам, понимая их потребности.
            </AboutTitle>
          </AdvantEnd>
        </AdvantBlock>
        <WorkBlock>
          <MainTitle>
            <SubTitle>Чем мы можем быть вам полезны</SubTitle>
          </MainTitle>
          <MainWork>
            <WorkItem>
              <BlockLogo>
                <Img src={product_1} alt='logo'/>
                <BlockTextMini>Управление циклом создания продукта</BlockTextMini>
              </BlockLogo>
              <WorkInfo>
                <BlockWhy>Почему мы?</BlockWhy>
                <AboutTitle>
                  Реализована система контроля усталости водителя для МосгорТранс
                </AboutTitle>
              </WorkInfo>
            </WorkItem>
          </MainWork>
        </WorkBlock>

        
      </Container>
    </Wrapper>
  )
}

export default AboutCompany

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  margin: 0;
  min-height: 100vh;
`;
const Container = styled.div`
  display: flex;
  flex-direction: column;
  color: #676767;
  width: calc(100% - 60px);
  margin: 0 auto;
  margin-top: 40px;
  gap: 32px;
`;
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
  
`;
const MainImg = styled.div`

`;
const Img = styled.img`
  border-radius: 20px;
`;
const MainText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 980px;
`;
const AboutTitle = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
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
  letter-spacing: 0.1em;
`;
const MainAdvant = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
const AdvantList = styled.div`
  display: flex;
  gap: 16px;
`;
const BlockLogo = styled.div`
  position: relative;
`;
const BlockText = styled.span`
  position: absolute;
  left: 20px;
  bottom: 20px;
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 24px;
  color: #FFFFFF;
  line-height: 31.2px;
  max-width: 350px;
`;
const BlockTextMini = styled(BlockText)`
  max-width: 265px;
`;
const AdvantInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
const BlockWhy = styled.span`
  color: #C6D0EB;
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 12px;
  line-height: 14.32px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;
const AdvantSubtitle = styled.span`
  font-size: 20px;
  font-weight: 400;
  line-height: 31.03px;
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

`;
const WorkItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 300px;
`;
const WorkInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
