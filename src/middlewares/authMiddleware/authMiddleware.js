import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.sendStatus(401).json({ message: "token not provided" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decode) => {
    if (err) {
      return res.sendStatus(403).json({ message: "Invalid token" });
    }
    req.userId = decode.id;
    next();
  });
};
export default authMiddleware;
