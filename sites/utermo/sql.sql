SELECT regions.regionName, COUNT(objs.textId)  FROM
`api.utermo.ru/regions` as regions JOIN `api.utermo.ru/objects` as objs
ON regions.regionNumber=objs.regionNumber  
GROUP BY regions.regionName 

/*Регионы которые есть в объектах, но нет в Regions List*/
SELECT * FROM 
(SELECT regionNumber as regnum_obg, region as regname_obj  FROM
`api.utermo.ru/objects` 
) as objs
LEFT  ONLY  JOIN `api.utermo.ru/regions` as regions
ON objs.regnum_obg = regions.regionNumber 

/* Взаимная выборка то что нет друг в друге */
 SELECT * FROM 
(SELECT regionNumber as regnum_obg, region as regname_obj  FROM
`api.utermo.ru/objects` 
) as objs
EXCLUSION   JOIN `api.utermo.ru/regions` as regions
ON objs.regnum_obg = regions.regionNumber 