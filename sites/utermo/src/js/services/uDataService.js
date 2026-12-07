import { createSharedServiceTest } from '../../../../../shared/js/services/dataServices.js';
import { blogCardsMapper } from '../utils/utils.js';

const {api, service} = createSharedServiceTest();

export const uDataServiceCreate = () => {
    return {
        ...service,
        getPtoObjects: () => api.getDataRequest('objects').then(objs => objs.filter(o =>o.typeOfEq=== "pto" )),
        getBtpObjects: () => api.getDataRequest('objects').then(objs => objs.filter(o =>o.typeOfEq=== "btp" ).sort((a,b)=> b.id -a.id)),
        getObjects: () => api.getDataRequest('objects'),
        getBlogCards: () => api.getDataRequest('blogcards').then(blogCardsMapper),
        getRegions: () => api.getDataRequest('regions_db'),
    }
};

export const uapi = api;