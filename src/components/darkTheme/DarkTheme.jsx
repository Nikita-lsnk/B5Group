import React from 'react'
import styled from 'styled-components'
import '../../index.css'

const DarkMode = () => {

  const setLightMode = () => {
    document.querySelector("body").setAttribute('data-theme', 'light')
  }
  const setDarkMode = () => {
    document.querySelector("body").setAttribute('data-theme', 'dark')
  }

  const ToggleTheme = e => {
    if (e.target.checked) setDarkMode();
    else setLightMode();
  }

  setDarkMode();
  return (
    <DarkThemeToggleInner>
      <DarkThemeToggle
        type='checkbox'
        onChange={ToggleTheme}
      />

    </DarkThemeToggleInner>
  )
}

export default DarkMode



const DarkThemeToggle = styled.input`
`;
const DarkThemeToggleInner = styled.div`

`;

