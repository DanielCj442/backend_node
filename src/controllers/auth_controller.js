const jwt = require('jsonwebtoken');

const SECRET = 'super_secret_key';

exports.login = (req, res) => {
  const { email, password } = req.body;

  // Simulación (luego DB)
  if (email !== 'test@test.com' || password !== '123456') {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const user = {
    id: '1',
    email,
  };

  const token = jwt.sign(user, SECRET, { expiresIn: '1h' });

  res.json({
    user,
    token,
  });
};
