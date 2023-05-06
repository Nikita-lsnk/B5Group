import React from 'react'
import styled from 'styled-components'

const WorkBlockItem = ({picture, textMini, why, title}) => {
  return (
    <WorkItem>
      <BlockLogo>
        <Img src={picture} alt='logo' />
        <BlockTextMini>{textMini}</BlockTextMini>
      </BlockLogo>
      <WorkInfo>
        <BlockWhy>{why}</BlockWhy>
        <AboutTitle>
          {title}
        </AboutTitle>
      </WorkInfo>
    </WorkItem>
  )
}

export default WorkBlockItem

const WorkItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 300px;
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
  color: var(--white_color);
  
`;
const BlockWhy = styled.span`
  color:var(--purple_color) ;
  font-family: 'San Francisco Pro Display Semibold';
  font-size: 12px;
  line-height: 14.32px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;
const AboutTitle = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  color:var(--gray_color);
`;
const WorkInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
const Img = styled.img`
  border-radius: 20px;
  box-shadow: 0px 15px 30px rgba(0, 0, 0, 0.25);
`;