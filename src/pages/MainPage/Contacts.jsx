import React from 'react'
import styled from 'styled-components'
import logoTgImg from '../../image/contact/tgLarge.svg'
import logoWhatsAppImg from '../../image/contact/whatsAppLarge.svg'
import { Link } from 'react-router-dom'
import { YMaps, Map, Placemark } from "react-yandex-maps";

const Contacts = () => {
  return (
    <Wrapper>
      <Container>
        <Title>Контакты</Title>
        <FindCompany>
          <Contact>
            <ContactCompany>
              <EmailCompany>
                info@b5g.ru
              </EmailCompany>
              <PhoneNumberCompany>
                +7 (495) 407-99-20
              </PhoneNumberCompany>
              <AddressCompany>
                г. Москва,<br />
                Ленинградский пр-т,д. 80 к.16, офис 601
              </AddressCompany>
            </ContactCompany>
            <ContactCompany>
              <OperatingMode>
                Режим работы
              </OperatingMode>
              <PhoneNumberCompany>
                +7 (495) 407-99-20
              </PhoneNumberCompany>
              <AddressCompany>
                г. Москва, <br />
                Ленинградский пр-т,д. 80 к.16, офис 601
              </AddressCompany>
              <SocialMedia>
                <Link to='#'>
                  <TgLogo src={logoTgImg} />
                </Link>
                <Link to='#'>
                  <WhatsAppLogo src={logoWhatsAppImg} />
                </Link>
              </SocialMedia>
            </ContactCompany>
          </Contact>


          <MapPoint >
            <YMaps>
              <Map
                className='mapPoint'
                defaultState={{
                  center: [55.807744, 37.508750],
                  zoom: 18
                }} >
                <Placemark geometry={[55.807744, 37.508750]}
                
                />
              </Map>
            </YMaps>
          </MapPoint>

        </FindCompany>

      </Container>
    </Wrapper>
  )
}

export default Contacts

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  margin: 0;
  min-height: 100vh;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  color: #676767;
  width: calc(100% - 60px);
  margin: 0 auto;
  margin-top: 40px;
  gap:24px;
`;

const Title = styled.span`
  font-family: 'San Francisco Pro Display Regular';
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  color: #676767;
`;

const FindCompany = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Contact = styled.div`
display: flex;
flex-direction:column;
gap:48px;
`;


const ContactCompany = styled.div`
  display: flex;
  flex-direction: column;
  font-family: 'San Francisco Pro Display Regular';
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 25px;
  color: #676767;
  gap: 16px;

`;

const EmailCompany = styled.div`

`;
const PhoneNumberCompany = styled.div`

`;
const AddressCompany = styled.div`
`;
const OperatingMode = styled.div`

`;
const MapPoint = styled.div`
  min-width:700px;
  min-height:400px;
`;
const SocialMedia = styled.div`
  display: flex;
  gap:24px;
  margin-top:10px;
`;

const TgLogo = styled.img`
  cursor: pointer;
`;

const WhatsAppLogo = styled.img`
  cursor: pointer;
`;



