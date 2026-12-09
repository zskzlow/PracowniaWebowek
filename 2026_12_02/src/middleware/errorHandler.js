const { getDb } = require("../mongo");

async function errorHandler(err, req, res, next) {
  let status = err.status || err.statusCode || 500;
  if (err.code === "P2025") status = 404;
  else if (err.code === "P2002" || err.code === "P2003") status = 409;
  else if (err.name === "PrismaClientValidationError") status = 400;

  const log = {
    timestamp: new Date(),
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    statusCode: status,
    message: err.message,
    code: err.code || null,
    stack: err.stack,
  };

  try {
    await getDb().collection("errorLogs").insertOne(log);
  } catch (e) {
    console.error("Błąd zapisu errorLogs:", e.message);
  }

  if (res.headersSent) return next(err);

  res.status(status).json({
    error: status === 500 ? "Błąd serwera" : err.message,
    status,
  });
}

module.exports = errorHandler;