import { createSharedServiceTest } from '../../../../../shared/js/services/dataServices.js';
import { reviewMapper } from '../utils/constants.js';

const {api, service} = createSharedServiceTest();

export const vikingDataServiceCreate = () => {
    return {
        ...service,
        getPrice: () => api.getDataRequest('price-items'),
        reviews: {
          pozh: ()=> api.getReviewRequest('pozharnye-rezervuary').then(reviewMapper)
        }
    }
};