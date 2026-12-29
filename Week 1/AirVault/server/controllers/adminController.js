import User from '../models/User.js';

export async function listUsers(_req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.status(200).json({
      count: users.length,
      users: users.map((user) => user.toJSON()),
    });
  } catch (error) {
    return next(error);
  }
}
