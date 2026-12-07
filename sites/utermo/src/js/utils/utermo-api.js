export function patchRegionXY(x,y,regionNumber) {
  const xToDb =  Math.floor(x);
  const yToDb =  Math.floor(y);
  const patchObj = JSON.stringify({
    x: xToDb,
    y: yToDb,
    regionNumber
  });
  console.log(patchObj);
  fetch('https://api.utermo.ru/data/regions_db', {
    method: 'POST',
    headers: {
      "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjIjoiZHJvbW90cm9uIiwiaWF0IjoxNzQyMjAxMjE0fQ.uDGcewQnXnfoc64I7tiTcvo6hpeblN-5QN2xc0MUz0k",
      'Content-Type': 'application/json',
    },
    body: patchObj
  });
}