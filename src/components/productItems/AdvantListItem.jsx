import React from 'react'
import styled from 'styled-components'

const AdvantListItem = ({picture, subtitle}) => {
  return (
    <AdvantList>
      <AdvImg src={picture} alt='mark' />
      <SubTitle>
        {subtitle}
      </SubTitle>
    </AdvantList>
  )
}

export default AdvantListItem

const SubTitle = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  color: var(--black_color-white);

`;
const AdvantList = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  text-align: justify;
  
`;
const AdvImg = styled.img`

`;