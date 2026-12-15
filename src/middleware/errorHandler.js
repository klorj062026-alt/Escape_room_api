function errorHandler(err, req, res, next) {
  // Dette er ikke en vanlig controller funksjon, så req og res trenger ikke komme først.
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
}

export default errorHandler;
