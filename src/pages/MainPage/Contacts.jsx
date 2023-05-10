import React from 'react'
import styled from 'styled-components'
import Container from '../../components/container/Container'
import logoTgImg from '../../image/contact/tgLarge.svg'
import logoWhatsAppImg from '../../image/contact/whatsAppLarge.svg'
import markerMapImg from '../../image/markerMap/pointMap.svg'
import { Link } from 'react-router-dom'
import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import { useContext } from 'react'
import { DarkModeContext } from '../../App'

const Contacts = () => {
  const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <ContactsInner>
        <Title $isDarkTheme={isDarkTheme}>Контакты</Title>
        <FindCompany>
          <Contact>
            <ContactCompany $isDarkTheme={isDarkTheme}>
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
            <ContactCompany $isDarkTheme={isDarkTheme}>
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
              <Map defaultState={
                {
                  center: [55.809499, 37.500244],
                  zoom: 14.5
                }}
              >
                <Placemark geometry={[55.807744, 37.508750]} options={{
                  iconLayout: 'default#image',
                  iconImageHref: 'https://cdn-icons-png.flaticon.com/512/10238/10238812.png',
                  iconImageSize: [60, 60],
                  iconImageOffset: [-40, -90]
                }}
                />
              </Map>
            </YMaps>
          </MapPoint>
        </FindCompany>
      </ContactsInner >
    </Container>

  )
}

export default Contacts


const ContactsInner = styled.div`
  display: flex;
  flex-direction:column;
  gap: 24px;
`;
const Title = styled.div`
  font-family: 'San Francisco Pro Display Regular';
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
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
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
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
  min-width:600px;
  min-height:400px;
`;

const SocialMedia = styled.div`
  display: flex;
  gap:24px;
  margin-top:10px;

`;

const TgLogo = styled.img`
  :hover {
    opacity: 0.5;
    cursor: pointer;
  }
`;

const WhatsAppLogo = styled.img`
  :hover {
    opacity: 0.5;
    cursor: pointer;
  }
`;



