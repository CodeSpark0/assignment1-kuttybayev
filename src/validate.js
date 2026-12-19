function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(value + 'T00:00:00Z');
  return !isNaN(date) && date.toISOString().slice(0, 10) === value;
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

// partial = true for PATCH: only the fields that were sent are checked
function validateEvent(body, partial) {
  const errors = [];

  if (body.title === undefined) {
    if (!partial) errors.push('title is required');
  } else if (!isNonEmptyString(body.title)) {
    errors.push('title must be a non-empty string');
  }

  if (body.city === undefined) {
    if (!partial) errors.push('city is required');
  } else if (!isNonEmptyString(body.city)) {
    errors.push('city must be a non-empty string');
  }

  if (body.date === undefined) {
    if (!partial) errors.push('date is required');
  } else if (!isValidDate(body.date)) {
    errors.push('date must be a valid date in format YYYY-MM-DD');
  }

  if (body.capacity !== undefined) {
    if (!Number.isInteger(body.capacity) || body.capacity <= 0) {
      errors.push('capacity must be an integer greater than 0');
    }
  }

  return errors;
}

module.exports = { validateEvent };
