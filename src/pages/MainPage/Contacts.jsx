import React from 'react'
import styled from 'styled-components'

const Contacts = () => {
  return (
    <Wrapper>
      <Container>
        <Title>Контакты</Title>
      </Container>
    </Wrapper>
  )
}

export default Contacts

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  margin: 0;
  min-height: 100vh;
`;
const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #676767;
  width: calc(100% - 60px);
  margin: 0 auto;
  margin-top: 40px;
`;
const Title = styled.span`

`;