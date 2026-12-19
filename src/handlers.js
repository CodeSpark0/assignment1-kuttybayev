const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateEvent } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

const FIELDS = ['title', 'city', 'date', 'capacity'];

function pickFields(body) {
  const result = {};
  for (const field of FIELDS) {
    if (body[field] !== undefined) {
      result[field] = body[field];
    }
  }
  return result;
}

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      name: 'Kuttybayev Alikhan',
      group: 'SE-2535',
      variant: 5,
      resource: 'events',
      endpoints: [
        'GET /',
        'GET /api/events',
        'GET /api/events?city=<value>',
        'GET /api/events/:id',
        'POST /api/events',
        'PUT /api/events/:id',
        'PATCH /api/events/:id',
        'DELETE /api/events/:id'
      ]
    }
  });
}

async function getAllEvents(req, res, searchParams) {
  let events = await readAll();
  const city = searchParams.get('city');
  if (city !== null) {
    events = events.filter((e) => String(e.city).toLowerCase() === city.toLowerCase());
  }
  sendJson(res, 200, { count: events.length, data: events });
}

async function getEventById(req, res, id) {
  const events = await readAll();
  const event = events.find((e) => e.id === id);
  if (!event) {
    return sendError(res, 404, 'Event not found');
  }
  sendJson(res, 200, { data: event });
}

async function createEvent(req, res) {
  const body = await parseBody(req);
  const errors = validateEvent(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const event = {
    id: crypto.randomUUID(),
    ...pickFields(body),
    createdAt: now,
    updatedAt: now
  };

  const events = await readAll();
  events.push(event);
  await writeAll(events);

  res.setHeader('Location', `/api/events/${event.id}`);
  sendJson(res, 201, { data: event });
}

async function replaceEvent(req, res, id) {
  const events = await readAll();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Event not found');
  }

  const body = await parseBody(req);
  const errors = validateEvent(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const event = {
    id: id,
    ...pickFields(body),
    createdAt: events[index].createdAt,
    updatedAt: new Date().toISOString()
  };
  events[index] = event;
  await writeAll(events);

  sendJson(res, 200, { data: event });
}

async function updateEvent(req, res, id) {
  const events = await readAll();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Event not found');
  }

  const body = await parseBody(req);
  const errors = validateEvent(body, true);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const event = {
    ...events[index],
    ...pickFields(body),
    updatedAt: new Date().toISOString()
  };
  events[index] = event;
  await writeAll(events);

  sendJson(res, 200, { data: event });
}

async function deleteEvent(req, res, id) {
  const events = await readAll();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Event not found');
  }

  events.splice(index, 1);
  await writeAll(events);

  res.statusCode = 204;
  res.end();
}

module.exports = {
  getInfo,
  getAllEvents,
  getEventById,
  createEvent,
  replaceEvent,
  updateEvent,
  deleteEvent
};
