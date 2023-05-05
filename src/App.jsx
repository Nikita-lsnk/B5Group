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
