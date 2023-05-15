import styled from "styled-components";
import "../../index.css";
import { useState, useContext, useEffect } from "react";
// import { DarkModeContext } from "../../App";
import { usePersistentStore } from "../../store/RootStore";
import { observer } from "mobx-react-lite";

const DarkMode = () => {
  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme, setIsDarkTheme } = useContext(DarkModeContext);
  const ToggleTheme = () => {
    SiteStore.setDarkMode();
  };

  return (
    <DarkThemeToggleInner>
      <CheckBoxContainer>
        <CheckBoxInput
          id="check"
          type="checkbox"
          onChange={ToggleTheme}
          value={SiteStore.CheckDarkMode()}
        />
        <CheckBoxLabel
          htmlFor="check"
          $isDarkTheme={SiteStore.CheckDarkMode()}
        ></CheckBoxLabel>
      </CheckBoxContainer>
    </DarkThemeToggleInner>
  );
};

export default observer(DarkMode);

const DarkThemeToggleInner = styled.div``;

const CheckBoxContainer = styled.div`
  position: relative;
  width: fit-content;
  height: 25px;
  margin: 20px;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
`;

const CheckBoxLabel = styled.label`
  position: absolute;
  top: 0;
  right: -30px;
  width: 50px;
  height: 25px;
  border-radius: 50px;
  background: ${(props) =>
    props.$isDarkTheme
      ? "linear-gradient(to bottom, #0078d2, #0078d2)"
      : "linear-gradient(to bottom, #b3b3b3, #e6e6e6)"};
  cursor: pointer;
  transition: all 0.3s ease;

  &::after {
    content: "";
    position: absolute;
    top: 1px;
    left: 1px;
    width: 23px;
    height: 23px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
    transform: ${(props) =>
      props.$isDarkTheme ? "translateX(25px)" : "ltranslateX(1px)"};
  }

  &:hover::after {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }
`;

const CheckBoxInput = styled.input`
  display: none;
  position: absolute;
  top: 0;
  left: 0;
  width: 50px;
  height: 25px;
`;
