const ImageKit = require('@imagekit/nodejs'); // 1. Use standard Capital CamelCase for the class
const { toFile } = ImageKit;

// 2. Create the instance using a distinct, lowercase variable name
const imagekit = new ImageKit({
    publicKey: process.env.IMAGE_PUBLIC_KEY,
    privateKey: process.env.IMAGE_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGE_URL_ENDPOINT
});

async function uploadFile(buffer) {
    const fileName = `${Date.now()}.jpg`;
    const file = await toFile(buffer, fileName);

    const result = await imagekit.files.upload({
        file,
        fileName
    });
    return result;
}

module.exports = uploadFile;
