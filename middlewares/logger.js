const morgan = require('morgan');

// Using morgan for standard request logging
// Format: :method :url :status :res[content-length] - :response-time ms
const loggerMiddleware = morgan('dev');

module.exports = loggerMiddleware;
