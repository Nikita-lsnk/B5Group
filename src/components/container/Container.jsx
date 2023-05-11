import styled from "styled-components";



const Container = styled.div`
  gap:24px;
  display: flex;
  flex-direction: column;
  color: #676767;
  padding:40px 30px;
  width:1000px;
  min-width:1000px;
  padding-left:305px;
  @media (max-width: 415px) { 
    margin-top:50px;
    padding:24px 16px; 
    min-width:fit-content;
    width:fit-content;
    gap: 16px;
  }

`;

export default Container