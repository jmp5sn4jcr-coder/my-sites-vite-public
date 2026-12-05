/* мапперы общих таблиц */

export const parseMaybeJson = (v) => {
  if (v == null) return null;
  if (typeof v !== 'string') return v; // уже массив/объект
  try {
    return JSON.parse(v);
  } catch {
    return v; // если это просто строка, не JSON
  }
};


export function renderLoading(state, buttonElement, textDefault, textOnLoading, textOnSended) {
  switch (state) {
    case 'default':
      buttonElement.textContent = textDefault;
      break;
    case 'loading':
      buttonElement.textContent = textOnLoading;
      break;
    case 'sended':
      buttonElement.textContent = textOnSended;
      break;
    default:
      buttonElement.textContent = textDefault;
  }
}

export function reduceArrayOfObjectsByKeyValue(arr, keyName) {
  return arr.reduce((acc, curr)=> ({
    ...acc,
    [curr[keyName]]: curr
  }), {})
};

export function useWindowSize() {
  let windowSize = window.innerWidth;
  function handleWindowResize() {
    setTimeout(setWindowWidth(window.innerWidth), 1500);
  }
  function setWindowWidth(updatedWidth) {
    windowSize = updatedWidth;
    //console.log(windowSize);
  }
  window.addEventListener('resize', handleWindowResize)
  return windowSize;
}
// resizeDebounce.js withResizeDebounce
export function useWindowSize1(instance, callback, delay = 300) {
  let timeoutId;

  function handleResize() {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      callback.call(instance, window.innerWidth);
    }, delay);
  }

  window.addEventListener('resize', handleResize);
  
  // Возвращаем функцию для cleanup
  return () => {
    clearTimeout(timeoutId);
    window.removeEventListener('resize', handleResize);
  };
}

// нигде не используется
export function isIntersection(arrA, arrB) {
  return arrA.some(item => arrB.includes(item));
}

export function isFullInclude(arrA, arrB) {
  console.log(arrA, arrB)
  return !arrA.some(item => !arrB.includes(item))
}

export function articlesMapper(tags, articles) {
  return articles.filter(item => isFullInclude(tags, item.tags));
}

export function articlesMapperForPtoPage(tags, articles) {
  return articles.filter(item => isFullInclude(tags, item.tagsForPtoPage));
}

