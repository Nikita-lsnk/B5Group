import React from "react";
import styled from "styled-components";
import Container from "../../components/container/Container";
import logoTgImg from "../../image/contact/tgLarge.svg";
import logoWhatsAppImg from "../../image/contact/whatsAppLarge.svg";
import { Link } from "react-router-dom";
import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import { useContext } from "react";
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from "../../App";

const Contacts = () => {

  const { SiteStore } = usePersistentStore();
  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <ContactsInner>
        <Title $isDarkTheme={SiteStore.CheckDarkMode()}>Контакты</Title>
        <FindCompany>
          <Contact>
            <ContactCompany $isDarkTheme={SiteStore.CheckDarkMode()}>
              <EmailCompany>
                <ContactLink href="mailto:info@b5g.ru">info@b5g.ru</ContactLink>
              </EmailCompany>
              <PhoneNumberCompany>
                <ContactLink href="tel:+74954079920">+7 (495) 407-99-20</ContactLink>
              </PhoneNumberCompany>
              <AddressCompany>
                г. Москва,
                <br />
                Ленинградский пр-т,д. 80 к.16, офис 601
              </AddressCompany>
            </ContactCompany>
            <ContactCompany $isDarkTheme={SiteStore.CheckDarkMode()}>
              <OperatingMode>Режим работы</OperatingMode>
              {/* <PhoneNumberCompany>+7 (495) 407-99-20</PhoneNumberCompany> */}
              <WorkMode>
                Пн - Пт: 9.00 - 18.00<br />
                Сб - Вс: Выходные
              </WorkMode>
            </ContactCompany>
          </Contact>
          <MapPoint>
            <YMaps>
              <Map
                defaultState={{
                  center: [55.807744, 37.50875],
                  zoom: 14.5,
                }}
              >
                <Placemark
                  geometry={[55.807744, 37.50875]}
                  options={{
                    iconLayout: "default#image",
                    iconImageHref: "/markerMap/pointMap.svg",
                    iconImageSize: [110, 110],
                    iconImageOffset: [-80, -120],
                  }}
                />
              </Map>
            </YMaps>
          </MapPoint>
        </FindCompany>
      </ContactsInner>
    </Container>
  );
};

export default observer(Contacts);

const ContactsInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
const Title = styled.div`
  font-family: "San Francisco Pro Display Regular";
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  @media screen and (max-width: 415px) {
    font-size: 20px;
  }
`;

const FindCompany = styled.div`
  display: flex;
  justify-content: space-between;
  @media screen and (max-width: 1000px) {
    flex-direction: column;
    gap: 26px;
  }
  @media screen and (max-width: 415px) {
    flex-direction: column;
    gap: 26px;
  }
  @media screen and (max-height: 415px){
    flex-direction: column;
    gap: 10px;
  }
`;

const Contact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const ContactCompany = styled.div`
  display: flex;
  flex-direction: column;
  font-family: "San Francisco Pro Display Regular";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 25px;
  color: ${(props) => (props.$isDarkTheme ? "#ECF1F4" : "#676767")};
  gap: 16px;
  @media screen and (max-width: 415px) {
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 155.14%;
  }
`;

const WorkMode = styled.div`
  line-height: 24.82px;
`;

const EmailCompany = styled.div``;

const PhoneNumberCompany = styled.div``;

const AddressCompany = styled.div``;

const ContactLink = styled.a`
  color: #3672F8;
  font-size: 16px;
  font-weight: 400;
  line-height: 24.82px;
  text-decoration: none;
  :hover,:focus{
    color: #88ACFF;
  }
`;

const OperatingMode = styled.div``;

const MapPoint = styled.div`
  min-width: 600px;
  min-height: fit-content;
    @media screen and (max-width: 1000px) {
    flex-direction: column;
    gap: 26px;
    /* width: fit-content;   */
  }
  @media screen and (max-width: 415px) {
    min-width: fit-content;
    min-height: fit-content;
    padding-bottom: 70px;
  }
  @media screen and (max-height: 415px){
    min-height: 300px;
  }
`;
