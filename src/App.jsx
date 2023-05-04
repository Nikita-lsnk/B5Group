import React from 'react'
import './App.css'
import styled from 'styled-components'
import Header from './components/navbar/Header'
import Product from './components/MainPage/Product'
import { Routes, Route } from 'react-router-dom'
import AboutCompany from './components/MainPage/AboutCompany'
import Contacts from './components/MainPage/Contacts'


const App = () => {
  return (
    <Wrapper>
      <Container>
        <Header/>
        <Routes>
          <Route path='/' element={<Product/>}/>
            <Route path='/aboutCompany' element={<AboutCompany/>}/>
            <Route path='/contacts' element={<Contacts/>}>
          </Route>
        </Routes>
        {/* <Product/> */}
      </Container>
    </Wrapper>
  )
}

export default App

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  margin: 0;
  
`;
const Container = styled.div`
  display: flex;
  align-items: center;
  margin: 0 auto;
  width: calc( 100% - 180px);
`;
