import React from 'react'
import styled from 'styled-components'
import { useContext } from 'react'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from '../../App'

const ReqTable = () => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (

    <MainTable>
      <RowGray $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>Полное наименование:</RowInfo>
        <RowInfoText>Общество с ограниченной ответственностью «Б5ГРУПП»</RowInfoText>
      </RowGray>
      <RowWhite $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>Сокращенное наименование:</RowInfo>
        <RowInfoText>ООО «Б5ГРУПП»</RowInfoText>
      </RowWhite >
      <RowGray $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>ИНН/КПП:</RowInfo>
        <RowInfoText>7718286905/771801001</RowInfoText>
      </RowGray>
      <RowWhite $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>ОГРН:</RowInfo>
        <RowInfoText>5157746108383</RowInfoText>
      </RowWhite>
      <RowGray $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>Юридический адрес:</RowInfo>
        <RowInfoText>107076, город Москва, Колодезный пер., д. 14, эт 6 пом XIII ком 41 рм8</RowInfoText>
      </RowGray>
      <RowWhite $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>Фактический адрес:</RowInfo>
        <RowInfoText>г. Тамбов, ул. Сергеева-Ценского, д. 36/49, пом. 2, офис 5</RowInfoText>
      </RowWhite >
      <RowGray $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>Телефон, факс:</RowInfo>
        <RowInfoText>+7 (495) 407-99-20</RowInfoText>
      </RowGray>
      <RowWhite $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>Электронная почта:</RowInfo>
        <RowInfoText>info@b5g.ru</RowInfoText>
      </RowWhite>
      <RowGray $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo>Сайт:</RowInfo>
        <RowInfoText>http://b5g.ru</RowInfoText>
      </RowGray>
      <RowWhite $isDarkTheme={SiteStore.CheckDarkMode()}>
        <RowInfo $isDarkTheme={SiteStore.CheckDarkMode()}>Банковские реквизиты:</RowInfo>
        <RowInfoText $isDarkTheme={SiteStore.CheckDarkMode()}>
          БИК 044525225<br />
          Р/С 40702810138000308147,<br />
          К/С 30101810400000000225
        </RowInfoText>
      </RowWhite>
    </MainTable>
  )
}

export default observer(ReqTable)

const MainTable = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;
const RowGray = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 16px;
  background-color: ${props => props.$isDarkTheme ? "#323940" : "#ECF1F4"};
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  @media screen and (max-width: 415px) {
    flex-direction: column;
    gap: 8px;
  }
`;
const RowWhite = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 16px;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  @media screen and (max-width: 415px) {
    flex-direction: column;
    gap: 8px;
  }
`;
const RowInfo = styled.span`
  display: flex;
  width: 50%;
  @media screen and (max-width: 415px) {
    width: fit-content;
    
  }
  
`;
const RowInfoText = styled(RowInfo)`
  font-family: 'San Francisco Pro Display Semibold';
`;