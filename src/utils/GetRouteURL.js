import React from 'react'

const GetRouteURL = (title) => {
  switch (title) {
    case "Цифровой двойник":
      return "/digitalPage";
    case "Система преобразования и хранения данных":
      return "/dataPage";
    case "Управление циклом создания продукта":
      return "/createProductPage";
    case "Разработка заказного ПО":
      return "/softwarePage";
    case "Консультационные услуги в области IT":
      return "/consultationPage";
    case "Автоматизации бизнес-процессов":
      return "/automationPage";
    default: 
      return "/"
  }
}

export default GetRouteURL