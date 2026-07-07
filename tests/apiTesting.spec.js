const {test, expect} = require('@playwright/test');
const apiClient = require('../utils/apiClient');

test('get all user', async () => {

 const apiContext = await apiClient.createContext();
 const response =  await apiContext.get('users?page=2');
 console.log(response.url());
 const responseBody = await response.json();
expect(response.status()).toBe(200);
console.log(responseBody);
expect(responseBody.data.length).toBeGreaterThan(0);
expect(responseBody.data[0].email).toContain('@reqres.in');
console.log(responseBody.data[0])
 const user = responseBody.data.find(user=>user.id === 9)
 console.log(user.first_name);
})

test('Create new user', async () => {
    const apiContext = await apiClient.createContext();
    const requestBody = {
        name: 'Shivam',
        job: 'QA Engineer'
    };

    const response = await apiContext.post('users', {
        data: requestBody
    });
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.name).toBe('Shivam');
    expect(responseBody.job).toBe('QA Engineer');
    expect(responseBody.id).toBeTruthy();
});

test('Update user details', async () => {
    const apiContext = await apiClient.createContext();
    const updatedBody = {
        name: 'Shivam Updated',
        job: 'Senior QA'
    };
    const response = await apiContext.put('users/2', {
        data: updatedBody
    });
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.name).toBe('Shivam Updated');
});

test('Delete user', async () => {
    const apiContext = await apiClient.createContext();
    const response = await apiContext.delete('users/2');
    expect(response.status()).toBe(204);
});

test('validate response time', async ({ request }) => {

    const startTime = Date.now();

    const response = await request.get(
        'https://fakestoreapi.com/products'
    );

    const endTime = Date.now();

    const responseTime = endTime - startTime;

    console.log(responseTime);

    expect(response.status()).toBe(200);

    expect(responseTime).toBeLessThan(2000);
});

test('validate product schema', async ({ request }) => {

    const response = await request.get(
        'https://fakestoreapi.com/products/1'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('price');
    expect(body).toHaveProperty('category');

    expect(typeof body.id).toBe('number');
    expect(typeof body.title).toBe('string');
    expect(typeof body.price).toBe('number');
});