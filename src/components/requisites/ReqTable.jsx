import React from 'react'
import styled from 'styled-components'

const ReqTable = () => {
  return (
    <MainTable>
      <RowGray>
        <RowInfo>Полное наименование:</RowInfo>
        <RowInfo>Общество с ограниченной ответственностью «Б5ГРУПП»</RowInfo>
      </RowGray>
      <RowWhite>
        <RowInfo>Сокращенное наименование:</RowInfo>
        <RowInfo>ООО «Б5ГРУПП»</RowInfo>
      </RowWhite>
      <RowGray>
        <RowInfo>ИНН/КПП:</RowInfo>
        <RowInfo>7718286905/771801001</RowInfo>
      </RowGray>
      <RowWhite>
        <RowInfo>ОГРН:</RowInfo>
        <RowInfo>5157746108383</RowInfo>
      </RowWhite>
      <RowGray>
        <RowInfo>Юридический адрес:</RowInfo>
        <RowInfo>107076, город Москва, Колодезный пер., д. 14, эт 6 пом XIII ком 41 рм8</RowInfo>
      </RowGray>
      <RowWhite>
        <RowInfo>Фактический адрес:</RowInfo>
        <RowInfo>г. Тамбов, ул. Сергеева-Ценского, д. 36/49, пом. 2, офис 5</RowInfo>
      </RowWhite>
      <RowGray>
        <RowInfo>Телефон, факс:</RowInfo>
        <RowInfo>+7 (495) 407-99-20</RowInfo>
      </RowGray>
      <RowWhite>
        <RowInfo>Электронная почта:</RowInfo>
        <RowInfo>info@b5g.ru</RowInfo>
      </RowWhite>
      <RowGray>
        <RowInfo>Сайт:</RowInfo>
        <RowInfo>http://b5g.ru</RowInfo>
      </RowGray>
      <RowWhite>
        <RowInfo>Банковские реквизиты:</RowInfo>
        <RowInfo>
          БИК 044525225<br/>
          Р/С 40702810138000308147,<br/>
          К/С 30101810400000000225
        </RowInfo>
      </RowWhite>
    </MainTable>
  )
}

export default ReqTable

const MainTable = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;
const RowGray = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 16px;
  background:var(--gray_background);
  color:var(--gray_color);
`;
const RowWhite = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 16px;
  color:var(--gray_color);
`;
const RowInfo = styled.span`
  display: flex;
  width: 50%;
  
`;