const { getDb } = require("../mongo");

function accessLogger(req, res, next) {
  const start = Date.now();

  res.on("finish", async () => {
    const log = {
      timestamp: new Date(),
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      userAgent: req.get("user-agent") || null,
      statusCode: res.statusCode,
      durationMs: Date.now() - start,
    };

    try {
    await getDb().collection("accessLogs").insertOne(log);
  } catch (err) {
    console.error("Błąd zapisu accessLogs:", err.message);
  }
  });

  next();
}

module.exports = accessLogger;