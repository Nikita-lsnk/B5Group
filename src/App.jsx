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
import DataPage from './components/productItems/dataPage'
import DigitalPage from './components/productItems/digitalPage'
import AutomationPage from './components/servicesItems/automationPage'
import ConsultationPage from './components/servicesItems/consultationPage'
import CreateProductPage from './components/servicesItems/createProductPage'
import SoftwarePage from './components/servicesItems/softwarePage'


const App = () => {
  return (
    <Wrapper>
      <Container>
        <Header/>
        <Routes>
          <Route path='/' element={<Product/>}/>
          <Route path='/aboutCompany' element={<AboutCompany/>}/>
          <Route path='/contacts' element={<Contacts/>}/>
          <Route path='/privacyPolicy' element={<PrivacyPolicy/>}/>
          <Route path='/requisites' element={<Requisites/>}/>

          <Route path='/dataPage' element={<DataPage/>}/>
          <Route path='/digitalPage' element={<DigitalPage/>}/>

          <Route path='/automationPage' element={<AutomationPage/>}/>
          <Route path='/consultationPage' element={<ConsultationPage/>}/>
          <Route path='/createProductPage' element={<CreateProductPage/>}/>
          <Route path='/softwarePage' element={<SoftwarePage/>}/>
          
        </Routes>
        {/* <Product/> */}
      </Container>
    </Wrapper>
  )
}

export default App

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  margin: 0;
  
`;
const Container = styled.div`
  display: flex;
  /* align-items: center; */
  margin: 0 auto;
  /* width: calc( 100% - 32px); */
`;
