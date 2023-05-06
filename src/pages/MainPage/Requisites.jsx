import React from 'react'
import styled from 'styled-components'
import ReqTable from '../../components/requisites/ReqTable'
import Container from '../../components/container/Container'


const Requisites = () => {
  return (
      <Container>
        <MainTitle>
          <Title>Реквизиты</Title>
        </MainTitle>
        <MainInfo>
          <SubTitle>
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
  color: var(--gray_color);
`;
const MainInfo = styled.div`
  
`;

const SubTitle = styled.span`
  color: var(--gray_color);
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
`;