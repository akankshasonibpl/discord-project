import dotenv from "dotenv";

dotenv.config();
console.log("Public key exists:", !!process.env.IMAGEKIT_PUBLIC_KEY);
console.log("Private key exists:", !!process.env.IMAGEKIT_PRIVATE_KEY);
console.log("URL exists:", !!process.env.IMAGEKIT_URL_ENDPOINT);

const { default: app } = await import("./src/app/app.js");
const { default: connectdb } = await import("./src/config/db.config.js");

const startServer = async () => {
    try {
        await connectdb();

        app.listen(process.env.PORT, () => {
            console.log("server is running on port", process.env.PORT);
        });

    } catch (error) {
        console.log(error);
    }
};

startServer();
