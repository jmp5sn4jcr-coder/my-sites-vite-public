import { createSharedServiceTest } from '../../../../../shared/js/services/dataServices.js';

const {api, service} = createSharedServiceTest();

export const tmDataServiceCreate = () => {
    return {
        ...service,
        getPtoObjects: () => api.getDataRequest('objects').then(objs => objs.filter(o =>o.typeOfEq=== "pto" )),
        getBtpObjects: () => api.getDataRequest('objects').then(objs => objs.filter(o =>o.typeOfEq=== "btp" )),
        getObjects: () => api.getDataRequest('objects'),
        getBlogCards: () => api.getDataRequest('blogCards'),
        getPartners: () => api.getDataRequest('partners'),

        // временно, пока не подключим унификацию createStatic
        sendBigForm: (data) => api.sendForm('big-form', data),
        sendCallForm: (data) => api.sendForm('small-form', data),
    }
};