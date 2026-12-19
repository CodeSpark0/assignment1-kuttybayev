function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function sendError(res, status, message, details) {
  const error = { status, message };
  if (details) error.details = details;
  sendJson(res, status, { error });
}

function badRequest(message) {
  const err = new Error(message);
  err.statusCode = 400;
  return err;
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => {
      let body;
      try {
        body = JSON.parse(data);
      } catch {
        return reject(badRequest('Invalid JSON'));
      }
      if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        return reject(badRequest('Body must be a JSON object'));
      }
      resolve(body);
    });
    req.on('error', reject);
  });
}

module.exports = { sendJson, sendError, parseBody };
