import { createSharedServiceTest } from '../../../../../shared/js/services/dataServices.js';

const {api, service} = createSharedServiceTest();

export const sskDataServiceCreate = () => {
    return {
        ...service,
        getObjects: () => api.getDataRequest('objects'),
    }
};