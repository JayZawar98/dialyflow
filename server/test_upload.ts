import fs from 'fs';
import path from 'path';

async function testUpload() {
    const boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW';
    const testFilePath = path.join(process.cwd(), 'test-upload.txt');
    fs.writeFileSync(testFilePath, 'Hello World Test Content');

    const fileContent = fs.readFileSync(testFilePath);

    // Construct manually multipart body since we don't have FormData in node (without polyfill usually)
    // Actually, Node 20 has built-in FormData!

    try {
        const formData = new FormData();
        // blob from buffer
        const blob = new Blob([fileContent], { type: 'image/png' });
        formData.append('file', blob, 'test-upload.png');

        console.log('1. Uploading file...');
        const uploadRes = await fetch('http://localhost:4000/api/upload', {
            method: 'POST',
            body: formData
        });

        if (!uploadRes.ok) {
            throw new Error(`Upload Failed: ${uploadRes.status} ${uploadRes.statusText}`);
        }

        const data = await uploadRes.json();
        console.log('Upload successful!', data);

        if (data.url) {
            console.log(`2. Fetching from: ${data.url}`);
            const fileRes = await fetch(data.url);

            if (!fileRes.ok) {
                throw new Error(`Fetch Failed: ${fileRes.status} ${fileRes.statusText}`);
            }

            const text = await fileRes.text();
            console.log('Fetch successful!');
            console.log('Content:', text);

            if (text === 'Hello World Test Content') {
                console.log('SUCCESS: Content matches!');
            } else {
                console.log('FAILURE: Content mismatch');
            }
        }

    } catch (err) {
        console.error('Test Failed:', err);
    } finally {
        if (fs.existsSync(testFilePath)) fs.unlinkSync(testFilePath);
    }
}

testUpload();
