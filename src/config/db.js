const {PrismaClient} = require("@prisma/client");

const prisma = new PrismaClient({
    log: process.env.NODE_ENV === "development" 
        ? ["query", "error", "warn"] 
        : ["error"],
});

const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("DB connected via Prisma");
    } catch (error) {
        console.error(`DB connection error: ${error.message}`);
        process.exit(1);
    }
};

const disconnectDB = async () => {
    /* try {
        await prisma.$disconnect();
        console.log("DB disconnected via Prisma");
    } catch (error) {
        console.error(`DB disconnection error: ${error.message}`);
        process.exit(1);
    } */
   await prisma.$disconnect();
};

module.exports = { connectDB, disconnectDB, prisma } ;