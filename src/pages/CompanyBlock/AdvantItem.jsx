import React from 'react'
import styled from 'styled-components'
import { useContext } from 'react'
import { DarkModeContext } from '../../App'

const AdvantItem = ({picture, title, why, subtitle}) => {
  const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <AdvantList>
      <BlockLogo>
        <Img src={picture} alt='logo' />
        <BlockText $isDarkTheme={isDarkTheme}>{title}</BlockText>
      </BlockLogo>
      <AdvantInfo>
        <BlockWhy>{why}</BlockWhy>
        <AdvantSubtitle $isDarkTheme={isDarkTheme}>
          {subtitle}
        </AdvantSubtitle>
      </AdvantInfo>
    </AdvantList>
  )
}

export default AdvantItem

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
  color: var(--white_color);
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#fff"};
  line-height: 31.2px;
  max-width: 350px;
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
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
`;
const Img = styled.img`
  border-radius: 20px;
  box-shadow: 0px 10px 40px rgba(0, 0, 0, 0.25);
`;