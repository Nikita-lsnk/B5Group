import React from 'react'
import styled from 'styled-components'
import ReqTable from '../../components/requisites/ReqTable'
import Container from '../../components/container/Container'
import { useContext } from 'react'
import { DarkModeContext } from '../../App'

const Requisites = () => {
  const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <MainTitle>
        <Title $isDarkTheme={isDarkTheme}>Реквизиты</Title>
      </MainTitle>
      <MainInfo>
        <SubTitle $isDarkTheme={isDarkTheme}>
          Ниже приведены реквизиты компании, в случае необходимости получения дополнительных документов: свидетельства о государственной регистрации, идентификационного номера налогоплательщика вы можете обратиться в бухгалтерию предприятия.
        </SubTitle>
      </MainInfo>
      <ReqTable />
    </Container>



  )
}

export default Requisites


const MainTitle = styled.div`

`;

const Title = styled.span`
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 24px;
  line-height: 31.2px; 
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  @media screen and (max-width: 415px) {
    font-size: 20px;
    line-height: 21.72px;
  }
`;

const MainInfo = styled.div`
  
`;

const SubTitle = styled.span`
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  
`;