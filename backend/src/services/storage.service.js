const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT
});

// async function uploadfile(file, filename) {
//     const result = await imagekit.upload({
//         file: file,
//         filename: filename
//     })
//     return result; 
// }

async function uploadfile(fileBuffer, filename) {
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