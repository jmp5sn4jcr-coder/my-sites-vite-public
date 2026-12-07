

//селекторы модальных окон
/*
export const callBackPopupSelector = '.popup-callback';
export const popupWithToSelector = '.popup-to';
export const popupWithMenuSelector = '.popup-menu';
*/

export const rgsSizes = [
  10, 3, 5, 4, 6, 7, 8, 9, 11, 12, 15, 20, 25, 30, 40, 50, 60, 75, 100, 200,
  150, 160, 120, 80, 70, 65, 45,
];
export const rvsSizes = [3, 5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 100];
export const rgspSizes = [
  10, 5, 3, 15, 20, 25, 30, 40, 50, 60, 75, 100, 80, 90, 150, 200
];
export const silosySizes = [
  10, 20, 30, 50, 60, 75, 100, 150, 200, 500, 600, 1000, 2000, 3000, 5000
];


export function reviewMapper(reviews) {
  return reviews.map(r=> ({
    ...r,
    collections: JSON.parse(r.collections)
  }))
}