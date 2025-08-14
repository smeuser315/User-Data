class UserService {
  registerUser(req, res) {
    const email = req.body.email.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    
    const existingUser = userDB.findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: "User already exists" });
    }

    
    return res.status(201).json({ message: "User registered" });
  }

  verifyEmail(req, res) {
    const email = req.body.email.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const user = userDB.findUserByEmail(email);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

   
    return res.status(200).json({ message: "Email verified" });
  }

  resendVerificationEmail(req, res) {
    const email = req.body.email.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const user = userDB.findUserByEmail(email);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    
    return res.status(200).json({ message: "Verification email sent" });
  }
}

module.exports = new UserService();
