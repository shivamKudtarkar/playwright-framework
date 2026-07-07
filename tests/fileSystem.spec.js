import {test, expect} from  '@playwright/test';
import fs from 'fs';

test('upload file', async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/upload');
    const filePath = 'files/test.png';
    await page.setInputFiles("#file-upload", filePath);
    await page.click('#file-submit');
    const uploadedFileName = await page.locator('#uploaded-files').textContent();
    expect(uploadedFileName).toContain('test.png');
    
})

test('download and save file',async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/download');
  const downloadPromise = page.waitForEvent('download');
  await page.click('text="example.txt"');
  const download = await downloadPromise;
  const filePath = `downloads/${download.suggestedFilename()}`;
  await download.saveAs(filePath);
    expect(
   fs.existsSync(filePath)
  ).toBeTruthy();
  //   const stats = fs.statSync(filePath);
  //   expect(stats.size)
  //  .toBeGreaterThan(0);

  
});