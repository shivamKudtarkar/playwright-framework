# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fileSystem.spec.js >> download and save file
- Location: tests/fileSystem.spec.js:15:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForEvent: Test timeout of 30000ms exceeded.
=========================== logs ===========================
waiting for event "download"
============================================================
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - link "Fork me on GitHub":
      - /url: https://github.com/tourdedave/the-internet
      - img "Fork me on GitHub" [ref=e5] [cursor=pointer]
    - generic [ref=e7]:
      - heading "File Downloader" [level=3] [ref=e8]
      - link "rf_upload_xbf_0tjg.txt" [ref=e9] [cursor=pointer]:
        - /url: download/rf_upload_xbf_0tjg.txt
      - link "zero_bytes_file.txt" [ref=e10] [cursor=pointer]:
        - /url: download/zero_bytes_file.txt
      - link "random_data.txt" [ref=e11] [cursor=pointer]:
        - /url: download/random_data.txt
      - link "example.txt" [ref=e12] [cursor=pointer]:
        - /url: download/example.txt
      - link "sample-upload.txt" [ref=e13] [cursor=pointer]:
        - /url: download/sample-upload.txt
      - link "pdf-1mb.pdf" [ref=e14] [cursor=pointer]:
        - /url: download/pdf-1mb.pdf
      - link "input.csv" [ref=e15] [cursor=pointer]:
        - /url: download/input.csv
      - link "Screenshot (2).png" [ref=e16] [cursor=pointer]:
        - /url: download/Screenshot (2).png
      - link "test_upload_file.txt" [ref=e17] [cursor=pointer]:
        - /url: download/test_upload_file.txt
      - link "upload-test.txt" [ref=e18] [cursor=pointer]:
        - /url: download/upload-test.txt
      - link "Jpeg_with_exif.jpeg" [ref=e19] [cursor=pointer]:
        - /url: download/Jpeg_with_exif.jpeg
      - link "CUSMA_DM.txt" [ref=e20] [cursor=pointer]:
        - /url: download/CUSMA_DM.txt
      - link "sample-1mb-test-file.dat" [ref=e21] [cursor=pointer]:
        - /url: download/sample-1mb-test-file.dat
      - link "688165639_2458324464594288_4131857674296524052_n.jpg" [ref=e22] [cursor=pointer]:
        - /url: download/688165639_2458324464594288_4131857674296524052_n.jpg
      - link "Fedramp - execute tests that should.txt" [ref=e23] [cursor=pointer]:
        - /url: download/Fedramp - execute tests that should.txt
      - link "sampleFile.txt" [ref=e24] [cursor=pointer]:
        - /url: download/sampleFile.txt
      - link "imageTest.jpg" [ref=e25] [cursor=pointer]:
        - /url: download/imageTest.jpg
      - link "upload-1105a2a8-edfc-4b18-b605-e3b060a56c8a-test-upload.txt" [ref=e26] [cursor=pointer]:
        - /url: download/upload-1105a2a8-edfc-4b18-b605-e3b060a56c8a-test-upload.txt
      - link "appreciation email.png" [ref=e27] [cursor=pointer]:
        - /url: download/appreciation email.png
      - link "hark_eval.txt" [ref=e28] [cursor=pointer]:
        - /url: download/hark_eval.txt
      - link "sample-zip-file.zip" [ref=e29] [cursor=pointer]:
        - /url: download/sample-zip-file.zip
      - link "Consignment.jpeg" [ref=e30] [cursor=pointer]:
        - /url: download/Consignment.jpeg
      - link "inputdata.json" [ref=e31] [cursor=pointer]:
        - /url: download/inputdata.json
      - link "nfile.jpg" [ref=e32] [cursor=pointer]:
        - /url: download/nfile.jpg
      - link "69a8927e97b2d.jpg" [ref=e33] [cursor=pointer]:
        - /url: download/69a8927e97b2d.jpg
      - link "contacts.csv" [ref=e34] [cursor=pointer]:
        - /url: download/contacts.csv
      - link "dlp.txt" [ref=e35] [cursor=pointer]:
        - /url: download/dlp.txt
      - link "text.txt" [ref=e36] [cursor=pointer]:
        - /url: download/text.txt
      - link "New Location PU code details.txt" [ref=e37] [cursor=pointer]:
        - /url: download/New Location PU code details.txt
      - link "halima.csv" [ref=e38] [cursor=pointer]:
        - /url: download/halima.csv
      - link "image (8).png" [ref=e39] [cursor=pointer]:
        - /url: download/image (8).png
      - link "QeagleLogo.jpeg" [ref=e40] [cursor=pointer]:
        - /url: download/QeagleLogo.jpeg
      - link "test.png" [ref=e41] [cursor=pointer]:
        - /url: download/test.png
      - link "MA.pdf" [ref=e42] [cursor=pointer]:
        - /url: download/MA.pdf
      - link "rf_upload_4o7yudpf.txt" [ref=e43] [cursor=pointer]:
        - /url: download/rf_upload_4o7yudpf.txt
      - link "rf_upload_p0eqv892.txt" [ref=e44] [cursor=pointer]:
        - /url: download/rf_upload_p0eqv892.txt
      - link "cmux-upload-test.txt" [ref=e45] [cursor=pointer]:
        - /url: download/cmux-upload-test.txt
      - link "upload_file.txt" [ref=e46] [cursor=pointer]:
        - /url: download/upload_file.txt
      - link "testing_firefox.pdf" [ref=e47] [cursor=pointer]:
        - /url: download/testing_firefox.pdf
      - link "testUpload.json" [ref=e48] [cursor=pointer]:
        - /url: download/testUpload.json
      - link "chromedriver.exe" [ref=e49] [cursor=pointer]:
        - /url: download/chromedriver.exe
      - link "sample_upload.txt" [ref=e50] [cursor=pointer]:
        - /url: download/sample_upload.txt
      - link "Selenium interview question (1).pdf" [ref=e51] [cursor=pointer]:
        - /url: download/Selenium interview question (1).pdf
      - link "testing_edge.pdf" [ref=e52] [cursor=pointer]:
        - /url: download/testing_edge.pdf
      - link "loopqa-upload-test.txt" [ref=e53] [cursor=pointer]:
        - /url: download/loopqa-upload-test.txt
      - link "test_upload.txt" [ref=e54] [cursor=pointer]:
        - /url: download/test_upload.txt
      - link "testing.pdf" [ref=e55] [cursor=pointer]:
        - /url: download/testing.pdf
      - link "testing.mp3" [ref=e56] [cursor=pointer]:
        - /url: download/testing.mp3
      - link "20MB.bin" [ref=e57] [cursor=pointer]:
        - /url: download/20MB.bin
      - link "buildinfo (13).json" [ref=e58] [cursor=pointer]:
        - /url: download/buildinfo (13).json
      - link "file.txt" [ref=e59] [cursor=pointer]:
        - /url: download/file.txt
      - link "LambdaTest.txt" [ref=e60] [cursor=pointer]:
        - /url: download/LambdaTest.txt
      - link "some-file.txt" [ref=e61] [cursor=pointer]:
        - /url: download/some-file.txt
      - link "test.txt" [ref=e62] [cursor=pointer]:
        - /url: download/test.txt
      - link "appreciation email2.png" [ref=e63] [cursor=pointer]:
        - /url: download/appreciation email2.png
  - generic [ref=e65]:
    - separator [ref=e66]
    - generic [ref=e67]:
      - text: Powered by
      - link "Elemental Selenium" [ref=e68] [cursor=pointer]:
        - /url: http://elementalselenium.com/
```

# Test source

```ts
  1  | import {test, expect} from  '@playwright/test';
  2  | import fs from 'fs';
  3  | 
  4  | test('upload file', async({page})=>{
  5  | 
  6  |     await page.goto('https://the-internet.herokuapp.com/upload');
  7  |     const filePath = 'files/test.png';
  8  |     await page.setInputFiles("#file-upload", filePath);
  9  |     await page.click('#file-submit');
  10 |     const uploadedFileName = await page.locator('#uploaded-files').textContent();
  11 |     expect(uploadedFileName).toContain('test.png');
  12 |     
  13 | })
  14 | 
  15 | test('download and save file',async ({ page }) => {
  16 | 
  17 |   await page.goto('https://the-internet.herokuapp.com/download');
> 18 |   const downloadPromise = page.waitForEvent('download');
     |                                ^ Error: page.waitForEvent: Test timeout of 30000ms exceeded.
  19 |   await page.click('text="puppy.png"');
  20 |   const download = await downloadPromise;
  21 |   const filePath = `downloads/${download.suggestedFilename()}`;
  22 |   await download.saveAs(filePath);
  23 |     expect(
  24 |    fs.existsSync(filePath)
  25 |   ).toBeTruthy();
  26 |     const stats = fs.statSync(filePath);
  27 |     expect(stats.size)
  28 |    .toBeGreaterThan(0);
  29 | 
  30 |   
  31 | });
```