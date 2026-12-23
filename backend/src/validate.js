
function checkItem(body, forUpdate = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Send a valid JSON body";
  }

  const requiredFields = ["title", "description", "priority", "dueDate"];

  // Check required fields when creating a task
  if (!forUpdate) {
    for (const field of requiredFields) {
      if (body[field] === undefined) {
        return field + " is required";
      }
    }
  }

  // Validate title and description
  for (const field of ["title", "description"]) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "string" || body[field].trim() === "") {
        return field + " is required and cannot be empty";
      }
    }
  }

  // Validate priority
  if (body.priority !== undefined) {
    if (!["Low", "Medium", "High"].includes(body.priority)) {
      return "Priority must be Low, Medium, or High";
    }
  }

  // Validate due date
  if (body.dueDate !== undefined) {
    const date = body.dueDate;

    if (
      typeof date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date
    ) {
      return "Enter a valid due date in YYYY-MM-DD format";
    }
  }

  // Validate status
  if (body.status !== undefined) {
    if (!["Pending", "Done"].includes(body.status)) {
      return "Status must be Pending or Done";
    }
  }

  return null;
}

module.exports = { checkItem };
