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
      <div className="checkbox-apple">
        <input
         className="yep"
          id="check-apple"
          type="checkbox"
          onChange={ToggleTheme}
        />
        <label htmlFor="check-apple"></label>
      </div>

    </DarkThemeToggleInner>
  )
}

export default DarkMode



const DarkThemeToggleInner = styled.div`

`;

