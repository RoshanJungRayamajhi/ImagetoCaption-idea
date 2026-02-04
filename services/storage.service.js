const { toFile } = require('@imagekit/nodejs');
const  ImageKit = require('@imagekit/nodejs');

const client = new ImageKit({
  privateKey: process.env['IMAGEKIT_PRIVATE_KEY'], // This is the default and can be omitted
});

async function uploadFile(file,filename){

 const response = await client.files.upload({
    file:file,
    fileName:filename,
    folder:"socialmediaapp"
 })
  return response;

}

module.exports={uploadFile};