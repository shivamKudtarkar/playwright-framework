import {test, expect} from '@playwright/test';
import fs from 'fs';
import {parse} from 'csv-parse/sync';
test.describe.configure({
  mode: 'serial'
});     

const users = parse(fs.readFileSync('test-data/users.csv'), {
    columns: true,
    skip_empty_lines: true
});

 for(let user of users){
     test(`validate user ${user.username}`, async ({page})=>{
         console.log(user.username+" "+user.password);
     } )
}



