import jwt from "jsonwebtoken";
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "5m" });
  // While signing the jwt token, I need to pass the payload in form of object
};

export default generateToken;
