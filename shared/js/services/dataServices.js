import Api from '../components/Api.js';
import  {
    articleDateMapper,
    newsDateMapper,
    contactsMapper,
    quizStepsMapper,
    dictMapper,
    galleryMapper,
    faqsMapper
} from '../utils/mappers.js'

const api = new Api({
    baseUrl: __GATEWAY_URL__,
    formsUrl: __FORMS_URL__,
    incident_api_postfix: __INCIDENT_API_POSTFIX__,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json;charset=utf-8',
    },
});

export const createSharedService = () => { 
    return {
        getNews: () => api.getSharedTable('news').then(newsDateMapper),
        getContacts: () => api.getSharedTable('contacts').then(contactsMapper),
        getDicts: () => api.getSharedTable('sharedDictAndFields').then(dictMapper),
        getFaqs: () => api.getSharedTable('faqs').then(faqsMapper),
        getGallery: () => api.getSharedTable('gallery').then(galleryMapper),    
    }
};

export const createSharedServiceTest = () => { 
    return {
        service: {
            getNews: () => api.getSharedTable('news').then(newsDateMapper),
            getContacts: () => api.getSharedTable('contacts').then(contactsMapper),
            getDicts: () => api.getSharedTable('sharedDictAndFields').then(dictMapper),
            getFaqs: () => api.getSharedTable('faqs').then(faqsMapper),
            getGallery: () => api.getSharedTable('gallery').then(galleryMapper),    
        },
        api
    }
};


export const createSskDataService = () => {
    return {
        getObjects: () => api.getDataRequest('objects')
    }
};