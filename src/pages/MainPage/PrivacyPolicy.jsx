import React from 'react';
import styled from 'styled-components';
import Container from '../../components/container/Container';
import { useContext } from 'react'
import { usePersistentStore } from "../../store/RootStore";
import { observer } from 'mobx-react-lite';
// import { DarkModeContext } from '../../App'

const Product = () => {
  const { SiteStore } = usePersistentStore();

  // const { isDarkTheme } = useContext(DarkModeContext);
  return (
    <Container>
      <Title $isDarkTheme={SiteStore.CheckDarkMode()}>Политика конфиденциальности</Title>
      <PrivacyPolicyText $isDarkTheme={SiteStore.CheckDarkMode()}>
        Настоящим в соответствии с Федеральным законом № 152-ФЗ «О персональных данных» от 27.07.2006 года Вы подтверждаете свое согласие на обработку компанией ООО «Б5ГРУПП» персональных данных: сбор, систематизацию, накопление, хранение, уточнение (обновление, изменение), использование, передачу исключительно в целях продажи программного обеспечения на Ваше имя, как это описано ниже, блокирование, обезличивание, уничтожение.
      </PrivacyPolicyText>
      <PrivacyPolicyText $isDarkTheme={SiteStore.CheckDarkMode()}>
        Компания ООО «Б5ГРУПП» гарантирует конфиденциальность получаемой информации. Обработка персональных данных осуществляется в целях эффективного исполнения заказов, договоров и иных обязательств, принятых компанией ООО «Б5ГРУПП» в качестве обязательных к исполнению.
      </PrivacyPolicyText>
      <PrivacyPolicyText $isDarkTheme={SiteStore.CheckDarkMode()}>
        В случае необходимости предоставления Ваших персональных данных правообладателю, дистрибьютору или реселлеру программного обеспечения в целях регистрации программного обеспечения на ваше имя, вы даёте согласие на передачу ваших персональных данных. Компания ООО «Б5ГРУПП» гарантирует, что правообладатель, дистрибьютор или реселлер программного обеспечения осуществляет защиту персональных данных на условиях, аналогичных изложенным в Политике конфиденциальности персональных данных.
      </PrivacyPolicyText>
      <PrivacyPolicyText $isDarkTheme={SiteStore.CheckDarkMode()}>
        Настоящее согласие распространяется на следующие Ваши персональные данные: фамилия, имя и отчество, адрес электронной почты, почтовый адрес доставки заказов, контактный телефон, платёжные реквизиты.
      </PrivacyPolicyText>
      <PrivacyPolicyText $isDarkTheme={SiteStore.CheckDarkMode()}>
        Срок действия согласия является неограниченным. Вы можете в любой момент отозвать настоящее согласие, направив письменное уведомления на адрес: г. Тамбов, ул. Сергеева-Ценского, д. 36/49, пом. 2, офис 5. с пометкой «Отзыв согласия на обработку персональных данных».
      </PrivacyPolicyText>
      <PrivacyPolicyText $isDarkTheme={SiteStore.CheckDarkMode()}>
        Обращаем ваше внимание, что отзыв согласия на обработку персональных данных влечёт за собой удаление Вашей учётной записи с Интернет-сайта https://b5g.ru/, а также уничтожение записей, содержащих ваши персональные данные, в системах обработки персональных данных компании ООО «Б5ГРУПП», что может сделать невозможным пользование интернет-сервисами компании ООО «Б5ГРУПП».
      </PrivacyPolicyText>
      <PrivacyPolicyText $isDarkTheme={SiteStore.CheckDarkMode()}>
        Гарантирую, что представленная мной информация является полной, точной и достоверной, а также что при представлении информации не нарушаются действующее законодательство Российской Федерации, законные права и интересы третьих лиц. Вся представленная информация заполнена мною в отношении себя лично.
      </PrivacyPolicyText>
      <PrivacyPolicyText $isDarkTheme={SiteStore.CheckDarkMode()}>
        Настоящее согласие действует в течение всего периода хранения персональных данных, если иное не предусмотрено законодательством Российской Федерации.
      </PrivacyPolicyText>
    </Container>

  )
}

export default observer(Product)

const PrivacyPolicyText = styled.div`
  font-family: 'San Francisco Pro Display Regular';
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 25px;
  color: #676767;
  text-align: justify;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
    @media screen and (max-width: 415px) { 
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 155.14%;
      text-align: left;
    }

`;

const Title = styled.div`
  font-family: 'San Francisco Pro Display Regular';
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 130%;
  color: ${props => props.$isDarkTheme ? "#ECF1F4" : "#676767"};
    @media screen and (max-width: 415px) { 
      font-style: normal;
      font-weight: 600;
      font-size: 20px;
      line-height: 31px;
    }
`;