import React from 'react'
import './App.css'
import styled from 'styled-components'
import Header from './components/navbar/Header'
import Product from './pages/MainPage/Product'
import { Routes, Route } from 'react-router-dom'
import AboutCompany from './pages/MainPage/AboutCompany'
import Contacts from './pages/MainPage/Contacts'
import PrivacyPolicy from './pages/MainPage/PrivacyPolicy'
import Requisites from './pages/MainPage/Requisites'
import DataPage from './components/productItems/DataPage'
import DigitalPage from './components/productItems/DigitalPage'
import AutomationPage from './components/servicesItems/AutomationPage'
import ConsultationPage from './components/servicesItems/ConsultationPage'
import CreateProductPage from './components/servicesItems/CreateProductPage'
import SoftwarePage from './components/servicesItems/SoftwarePage'
import { useState, createContext } from 'react'
import HeaderMobile from './components/navbar/HeaderMobile'
import { PersistentStoreProvider, usePersistentStore } from './store/RootStore'
import { observer } from 'mobx-react-lite'






const App = () => {
  // const [isDarkTheme, setIsDarkTheme] = useState(false);
  const { SiteStore } = usePersistentStore;

  return (
    <PersistentStoreProvider>
      <Wrapper $isDarkTheme={SiteStore.CheckDarkMode()}>
        <HeaderMobile />
        <Container >
          <Header/>
          <Routes>
            <Route path='/' element={<Product />} />
            <Route path='/aboutCompany' element={<AboutCompany />} />
            <Route path='/contacts' element={<Contacts />} />
            <Route path='/privacyPolicy' element={<PrivacyPolicy />} />
            <Route path='/requisites' element={<Requisites />} />
            <Route path='/dataPage' element={<DataPage />} />
            <Route path='/digitalPage' element={<DigitalPage />} />
            <Route path='/automationPage' element={<AutomationPage />} />
            <Route path='/consultationPage' element={<ConsultationPage />} />
            <Route path='/createProductPage' element={<CreateProductPage />} />
            <Route path='/softwarePage' element={<SoftwarePage />} />
          </Routes>
        </Container>
      </Wrapper>
    </PersistentStoreProvider>
    
      
    
  )
}

export default observer(App);

const Wrapper = styled.div`
  min-height:100vh;
  display: flex;
  width: 100%;
  margin: 0;
  background-color: ${props => props.$isDarkTheme ? "#22272B" : "white"};
    @media screen and (max-width: 415px) { 
      flex-direction:column;
  }
`;

const Container = styled.div`
  display: flex;
  margin: 0 auto;
    @media screen and (max-width: 415px) { 
      margin-top:50px;
    }
`;
