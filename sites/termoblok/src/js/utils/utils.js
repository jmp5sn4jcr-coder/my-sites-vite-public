export const parseMaybeJson = (v) => {
  if (v == null) return null;
  if (typeof v !== 'string') return v; // уже массив/объект
  try {
    return JSON.parse(v);
  } catch {
    return v; // если это просто строка, не JSON
  }
};

// обновление секции с изменением текста кнопки и задаем новый массив элементов
export function updateProjectSection(section, dataArr, buttonEl, buttonText) {
  section.setItems(dataArr);
  section.clear();
  section.renderItems();
  buttonEl.textContent = buttonText;
}

// переключатель форм type: на вход 'big' или 'free' и экземпляр табов
export function changeForm(type, tabs) {
  const index = { big: 0, free: 1 }[type];
  if (index !== undefined) tabs.setVisible(index);
}

function telsMapper(telephoneNumbers) {
  return telephoneNumbers.map(i => ({
    tel_url: `tel:${i.replace(/[^\d+]/g, '')}`, // оставляем только цифры и плюс
    tel_text: i
  }));
}

// возможно потребуется при добавлении емэйлов
function emailsMapper(emails) {
  return emails.map(i => ({
    email_url: `mailto:${i}`,
    email_text: i
  }));
}

/* Функция группировки данных с сервера к рабочему варианту (секция карта с партнерами) */
export function groupNameByIdToArr(result, partner) {
  let findedIndexInAcc = result.findIndex(i => i.name === partner.city);
  if (findedIndexInAcc!==-1) {
    result[findedIndexInAcc]['htmlData'].push({
      ...partner,
      telephoneNumbers: telsMapper(parseMaybeJson(partner.telephoneNumbers)),
      emails: parseMaybeJson(partner.emails)
    })
    return result;
  }
  return [
    ...result,
    {
      name: partner.city,
      textId: partner.city_text_id,
      htmlData: [{
        ...partner,
        telephoneNumbers: telsMapper(parseMaybeJson(partner.telephoneNumbers)),
        emails: parseMaybeJson(partner.emails)
      }]
    }
  ]
};