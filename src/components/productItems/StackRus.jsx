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
import StackRusItem from './StackRusItem'


const StackRus = () => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);

  return (

    <Container>
      <MainContent>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>СтэкРус</MainTitle>
        </MainInfo>
        <MainImg>
          <Img src={SiteStore.CheckDarkMode() ? "https://res.cloudinary.com/dmxoqnqsu/image/upload/v1687421927/darkLogo_s8fwj9.png" : "https://res.cloudinary.com/dmxoqnqsu/image/upload/v1687421927/whiteLogo_uocjfl.png"} alt='logo' />
        </MainImg>
        <MainButtonTitle>
          <ButtonLink href='https://stackrus.ru/login'>Попробовать демо-версию</ButtonLink>
        </MainButtonTitle>
        <MainText>
          <SubTitle $isDarkTheme={SiteStore.CheckDarkMode()}>
            Целью созданного программного обеспечения является автоматизация процессов
            сбора, агрегации и визуализации информации о заключении сделок по покупке/продаже
            продукции.
          </SubTitle>
        </MainText>
        <MainInfo>
          <MainTitle $isDarkTheme={SiteStore.CheckDarkMode()}>Для достижения поставленной цели в рамках реализованного пилотного проекта ПО
            решает следующие задачи:</MainTitle>
        </MainInfo>
        <MainText>
          <StackRusItem
            picture = {SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Хранилище информации о заключении сделок по покупке/продаже продукции. (далее – Хранилище информации)'}
          />
          <StackRusItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Сервис автоматизированной оценки стоимости логистического плеча.'}
          />
          <StackRusItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Сервис интеграции с 1С:ERP.'}
          />
          <StackRusItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Личный кабинет сотрудника.'}
          />
          <StackRusItem
            picture={SiteStore.CheckDarkMode() ? checkMarkGray : checkMarkWhite}
            subtitle={'Личный кабинет руководителя направления.'}
          />

        </MainText>
      </MainContent>

    </Container>
  )
}

export default StackRus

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
    height: 100px;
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

const MainButtonTitle = styled.div`
    display:flex;
    justify-content: center;
    margin-right: 20px;
      
`;
const ButtonLink = styled.a`
    text-decoration: none;
    color: #FFFFFF;
    border-radius: 4px;
    
    border: none;
    padding: 10px 15px;
    background-color: #3672F8;
    :hover,:focus{
      background-color: #88ACFF;
    }
`;
