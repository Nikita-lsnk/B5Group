import styled from 'styled-components'
import '../../index.css'
import { useState, useContext } from 'react'
import { DarkModeContext } from '../../App'


const DarkMode = () => {
  const { isDarkTheme, setIsDarkTheme } = useContext(DarkModeContext);
  const ToggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  return (
    <DarkThemeToggleInner isDarkTheme={isDarkTheme} >
      <div className="checkbox">
        <input
          className="yep"
          id="check"
          type="checkbox"
          onChange={ToggleTheme}
        />
        <label htmlFor="check"></label>
      </div>
    </DarkThemeToggleInner>
  )
}

export default DarkMode



const DarkThemeToggleInner = styled.div`
`;

