import User from "../models/user.js";

const roleMiddleware = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      const clerkId = req.auth.userId;

      const user = await User.findOne({ clerkId });

      if (!user) {
        return res.status(404).send("User not found");
      }

      if (!allowedRoles.includes(user.role)) {
        return res.status(403).send("Access denied");
      }

      req.user = user;

      next();
    } catch (err) {
      console.log(err);
      res.status(500).send("Server error");
    }
  };
};

export default roleMiddleware;