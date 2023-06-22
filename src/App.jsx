import React from 'react'
import './App.css'
import styled from 'styled-components'
import Header from './components/navbar/Header'
import Product from './pages/Product'
import { Routes, Route } from 'react-router-dom'
import AboutCompany from './pages/AboutCompany'
import Contacts from './pages/Contacts'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Requisites from './pages/Requisites'
import HeaderMobile from './components/navbar/HeaderMobile'
import { usePersistentStore } from './store/RootStore'
import { observer } from 'mobx-react-lite'
import { TemplatePage } from './pages/TemplatePage/TemplatePage'
import StackRus from './components/productItems/StackRus'



const App = () => {
  const { SiteStore } = usePersistentStore();

  return (
    
      <Wrapper $isDarkTheme={SiteStore.CheckDarkMode()}>
        <HeaderMobile />
        <Container >
          <Header/>
          <Routes>
            <Route path='/' element={<Product />} />
            <Route path='/aboutCompany' element={<AboutCompany />} />
            <Route path='/contacts' element={<Contacts />} />
            <Route path='/privacyPolicy' element={<PrivacyPolicy />} />
            <Route path='/stackRus' element={<StackRus/>} />
            <Route path='/requisites' element={<Requisites />} />
            
            <Route path='/page_tamplate' element={<TemplatePage />} />
          </Routes>
        </Container>
      </Wrapper>
  )
}

export default observer(App);

const Wrapper = styled.div`
  min-height:100vh;
  display: flex;
  margin: 0;
  background-color: ${props => props.$isDarkTheme ? "#22272B" : "white"};
    @media screen and (max-width: 1375px) { 
      /* width: fit-content; */
  }
    @media screen and (max-width: 415px) { 
      flex-direction:column;
  }
`;

const Container = styled.div`
  display: flex;
  margin: 0 auto;
    @media screen and (max-width: 415px) { 
      margin: unset;
    }
`;
