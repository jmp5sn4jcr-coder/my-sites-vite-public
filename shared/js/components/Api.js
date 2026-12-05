export default class Api {
    constructor({baseUrl, headers, formsUrl, incident_api_postfix = ""}) {
        this._baseUrl = baseUrl;
        this._formsUrl = formsUrl;
        this._headers = headers;
        this._incident_api_postfix = incident_api_postfix;
    }

    _isResponseOk(response) {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(`Ошибка: ${response.status}`);
        }
    }

    getDataRequest(tableName) { // postfix - на случай аварийного отключения апи
        return fetch(`https://${this._baseUrl}/data/${tableName}${this._incident_api_postfix}`, {
            headers: this._headers,
        })
        .then((response) => {
            return this._isResponseOk(response);
        })
    }

    getCustomRequest(sqlTemplateId) {
        return fetch(`https://${this._baseUrl}/custom/${sqlTemplateId}`, {
            headers: this._headers,
        })
        .then((response) => {
            return this._isResponseOk(response);
        })
    }

    getSharedTable(tableName) {
        return fetch(`https://${this._baseUrl}/${tableName}${this._incident_api_postfix}`, {
            headers: this._headers,
        })
        .then((response) => {
            return this._isResponseOk(response);
        })
    }

    getReviewRequest(textId) {
        return fetch(`https://${this._baseUrl}/reviews/${textId}`, {
            headers: this._headers,
        })
        .then((response) => {
            return this._isResponseOk(response);
        })
    }

    sendForm(templateId, formDataJson) {
         return fetch(`https://${this._formsUrl}/forms/${templateId}`, {
            method : 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formDataJson),
            isBase64Encoded: false
        })
        .then((response) => {
            console.log(response);
            return this._isResponseOk(response);
        })
    }
}
