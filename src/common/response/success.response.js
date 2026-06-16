export const SuccessResponse = ({
  res,
  message = "Successful",
  status = 200,
  data = undefined,
} = {}) => {
  res.status(status).json({ message, data });
};
