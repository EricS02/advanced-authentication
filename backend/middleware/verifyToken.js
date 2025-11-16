import jwt, { decode } from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.cookies.token;
  if (!token)
    return res
      .status(401)
      .json({ succes: false, message: "Unauthorized no token provided" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    if (!decoded)
      return res
        .status(401)
        .json({ sucess: false, message: "Unauthorized no token providedF" });

        req.userId = decoded.userId
        next()
  } catch (error) {
    console.log("Error in verifying token ", error)
    return res.status(500).json({sucess: false, message: "Server error"})
  }
};
