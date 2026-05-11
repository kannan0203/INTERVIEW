const User = require('../models/User');

const userController = {
  // Get user profile
  getUserProfile: async (req, res, next) => {
    try {
      const userId = req.userId;
      const user = await User.findById(userId).select('-password');

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ user });
    } catch (error) {
      next(error);
    }
  },

  // Update user profile
  updateUserProfile: async (req, res, next) => {
    try {
      const userId = req.userId;
      const { name, bio, profilePicture } = req.body;

      const user = await User.findByIdAndUpdate(
        userId,
        { name, bio, profilePicture },
        { new: true, runValidators: true }
      ).select('-password');

      res.json({ message: 'Profile updated successfully', user });
    } catch (error) {
      next(error);
    }
  },

  // Change password
  changePassword: async (req, res, next) => {
    try {
      const userId = req.userId;
      const { oldPassword, newPassword, confirmPassword } = req.body;

      if (newPassword !== confirmPassword) {
        return res.status(400).json({ message: 'New passwords do not match' });
      }

      const user = await User.findById(userId);

      // Verify old password
      const isValid = await user.comparePassword(oldPassword);
      if (!isValid) {
        return res.status(401).json({ message: 'Incorrect password' });
      }

      user.password = newPassword;
      await user.save();

      res.json({ message: 'Password changed successfully' });
    } catch (error) {
      next(error);
    }
  },

  // Get user by ID (for other users' profiles)
  getUserById: async (req, res, next) => {
    try {
      const user = await User.findById(req.params.id).select('-password');

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ user });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = userController;
