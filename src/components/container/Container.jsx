import styled from "styled-components";



const Container = styled.div`
  gap:24px;
  display: flex;
  flex-direction: column;
  color: #676767;
  padding:40px 30px;
  max-width:1000px;
  min-width:1000px;
  padding-left:340px;
  @media screen and (max-width: 1032px) { 
    padding:24px 350px; 
    min-width:fit-content;
    width:100%;
    gap: 16px;
    /* margin:0 auto; */
  }
    @media screen and (max-width: 1375px) {
      padding:24px 16px; 
      margin-top: 50px;
    }
  @media screen and (max-width: 415px) { 
    padding:24px 16px; 
    min-width:fit-content;
    width:fit-content;
    gap: 16px;
  }
  @media screen and (max-height: 415px) { 
    margin-top: 30px;
  }
  

`;

export default Container