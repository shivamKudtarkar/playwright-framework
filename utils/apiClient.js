const {request} = require('@playwright/test') 

class APIClient{
    async createContext(){
        const apiContext = await request.newContext({
            baseURL: 'https://reqres.in/api/',
            extraHTTPHeaders: {
                'x-api-key': 'free_user_3Dt8e46rZV7eTuFDqSu3QeW48nA',
                'Content-Type': 'application/json'
            }
        });
        return apiContext;
    }
}

module.exports = new APIClient();


export async function createApiContext(
  baseURL,
  headers = {}
) {
  return request.newContext({
    baseURL,
    extraHTTPHeaders: headers
  });
}