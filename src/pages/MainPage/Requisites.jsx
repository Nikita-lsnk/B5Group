import React from 'react'
import styled from 'styled-components'
import ReqTable from '../../components/requisites/ReqTable'



const Requisites = () => {
  return (
    <Wrapper>
      <Container>
        <MainTitle>
          <Title>Реквизиты</Title>
        </MainTitle>
        <MainInfo>
          <SubTitle>
          Ниже приведены реквизиты компании, в случае необходимости получения дополнительных документов: свидетельства о государственной регистрации, идентификационного номера налогоплательщика вы можете обратиться в бухгалтерию предприятия.
          </SubTitle>
        </MainInfo>
        <ReqTable/>
      </Container>
    </Wrapper>
      
    
    
  )
}

export default Requisites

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
  margin: 40px 32px;
  gap:24px;
  max-width: 1000px;
`;
const MainTitle = styled.div``;

const Title = styled.span`
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 24px;
  line-height: 31.2px; 
`;
const MainInfo = styled.div`
  
`;

const SubTitle = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
`;