import app from './app.js';
import cloudinary from 'cloudinary';

const port = Number(process.env.PORT) || 3000;

cloudinary.v2.config({
    cloud_name : process.env.CLOUD_NAME,
    api_key : process.env.CLOUDINARY_API_KEY,
    api_secret : process.env.CLOUDINARY_API_SECRET
})

app.listen(port, () => {
    console.log(`Server is Running - http://localhost:${port}`);
})