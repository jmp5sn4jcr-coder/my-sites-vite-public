function generateUpsertQuery(items) {
    const columns = [
   
      'price_category_id',
      'price_rub',
      'name',
      'typeId',
      'tiNumberFromTm',
      'naznach',
      'naznachEN',
      'sreda1',
      'sreda2',
      'grSredaParameters',
      'nagrSredaParameters',
      'grSredaConnection',
      'nagrSredaConnection',
      'moshnostMeasure',
      'moshnostNumber',
      'sOfHeatexchange',
      'zapasPoverhnosti',
      'plastinKolich',
      'hodov',
      'massa',
      'path',
      'categoryPath',
      'categoryName'
    ];
  
    //${item.id ? `"${item.id}"` : 'NULL'},
    const values = items.map(item => {
      return `(
        NULL, -- price_category_id
        NULL, -- price_rub
        ${item.name ? `"${escapeString(item.name)}"` : 'NULL'},
        ${item.typeId ? `"${escapeString(item.typeId)}"` : 'NULL'},
        ${item.tiNumberFromTm ? `"${escapeString(item.tiNumberFromTm)}"` : 'NULL'},
        ${item.naznach ? `"${escapeString(item.naznach)}"` : 'NULL'},
        ${item.naznachEN ? `"${escapeString(item.naznachEN)}"` : 'NULL'},
        ${item.sreda1 ? `"${escapeString(item.sreda1)}"` : 'NULL'},
        ${item.sreda2 ? `"${escapeString(item.sreda2)}"` : 'NULL'},
        ${item.grSredaParameters ? `Json(@@${JSON.stringify(item.grSredaParameters).replace(/'/g, "''")}@@)` : 'NULL'},
        ${item.nagrSredaParameters ? `Json(@@${JSON.stringify(item.nagrSredaParameters).replace(/'/g, "''")}@@)` : 'NULL'},
        ${item.grSredaConnection ? `Json(@@${JSON.stringify(item.grSredaConnection).replace(/'/g, "''")}@@)` : 'NULL'},
        ${item.nagrSredaConnection ? `Json(@@${JSON.stringify(item.nagrSredaConnection).replace(/'/g, "''")}@@)` : 'NULL'},
        ${item.moshnostMeasure ? `"${escapeString(item.moshnostMeasure)}"` : 'NULL'},
        ${item.moshnostNumber ? `CAST("${escapeString(item.moshnostNumber.toString())}" AS Decimal(22,9))` : 'NULL'},
        ${item.sOfHeatexchange ? `"${escapeString(item.sOfHeatexchange)}"` : 'NULL'},
        ${item.zapasPoverhnosti ? `"${escapeString(item.zapasPoverhnosti)}"` : 'NULL'},
        ${item.plastinKolich ? `"${escapeString(item.plastinKolich)}"` : 'NULL'},
        ${item.hodov ? `"${escapeString(item.hodov)}"` : 'NULL'},
        ${item.massa ? `"${escapeString(item.massa)}"` : 'NULL'},
        ${item.path ? `"${escapeString(item.path)}"` : 'NULL'},
        ${item.categoryPath ? `"${escapeString(item.categoryPath)}"` : 'NULL'},
        ${item.categoryName ? `"${escapeString(item.categoryName)}"` : 'NULL'}
      )`;
    }).join(',\n    ');
  
    return `UPSERT INTO \`api.termoblok.ru/price-items\`
      ( ${columns.map(c => `\`${c}\``).join(', ')} )
  VALUES 
      ${values};`;
  }
  
  // Вспомогательная функция для экранирования строк
  function escapeString(str) {
    return str.replace(/"/g, '""').replace(/'/g, "''").trim();
  }
  
  export {
    escapeString,
    generateUpsertQuery
  }
  