
const requestLogger = (req, res, next) => {
    const timeElapsed = Date.now();
    const today = new Date(timeElapsed);
    console.log(`today.toUTCString() ${req.method} ${req.originalUrl}`);
    // console.log(`[${new Date().toUTCString()}] ${req.method} ${req.originalUrl}`);
    next();
}


export default requestLogger;



