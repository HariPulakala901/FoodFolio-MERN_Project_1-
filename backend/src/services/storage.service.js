const ImageKit = require("imagekit");

const { IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_ENDPOINT } = process.env;

let imagekit = null;
let imageKitConfigured = false;

if (IMAGEKIT_PUBLIC_KEY && IMAGEKIT_PRIVATE_KEY && IMAGEKIT_URL_ENDPOINT) {
  imagekit = new ImageKit({
    publicKey: IMAGEKIT_PUBLIC_KEY,
    privateKey: IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: IMAGEKIT_URL_ENDPOINT,
  });
  imageKitConfigured = true;
} else {
  console.warn(
    'ImageKit not configured. Set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY and IMAGEKIT_URL_ENDPOINT in your .env to enable uploads.'
  );
}

// async function uploadfile(file, filename) {
//     const result = await imagekit.upload({
//         file: file,
//         filename: filename
//     })
//     return result; 
// }

async function uploadfile(fileBuffer, filename) {
  if (!imageKitConfigured) {
    const msg =
      'ImageKit is not configured. Please set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY and IMAGEKIT_URL_ENDPOINT in your environment.';
    console.error(msg);
    throw new Error(msg);
  }

  try {
    const base64File = fileBuffer.toString("base64");

    const result = await imagekit.upload({
      file: base64File,
      fileName: filename,
    });

    return result;
  } catch (err) {
    console.error("❌ ImageKit upload error:", err);
    throw err;
  }
}

module.exports = {
    uploadfile,
};