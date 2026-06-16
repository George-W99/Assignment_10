export const errorResponse = ({
  status = 400,
  message = "Something went wrong",
  extra = undefined,
} = {}) => {
  throw new Error(message, { cause: { status, extra } });
};

export const BadRequestError = ({
  message = "Bad Request",
  extra = undefined,
}) => {
  return errorResponse({ status: 400, message: message, extra: extra });
};

export const errorUnauthorized = ({
  message = "Unauthorized",
  extra = undefined,
}) => {
  return errorResponse({ status: 401, message: message, extra: extra });
};

export const errorForbidden = ({
  message = "Forbidden",
  extra = undefined,
}) => {
  return errorResponse({ status: 403, message: message, extra: extra });
};

export const errorNotFound = ({ message = "Not Found", extra = undefined }) => {
  return errorResponse({ status: 404, message: message, extra: extra });
};

export const errorConflit = ({ message = "Conflict", extra = undefined }) => {
  return errorResponse({ status: 409, message: message, extra: extra });
};

export const globalHandleError = (err, req, res, next) => {
  let stat = err.status ? err.status : err.cause ? err.cause.status : 500;
  let extraInfo = err.extra
    ? err.extra
    : err.cause
    ? err.cause.extra
    : undefined;
  res.status(stat).json({ error: err.message, extra: extraInfo });
};
