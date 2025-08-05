const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
  { id: 1, name: 'Ali' },
  { id: 2, name: 'Sara' }
];

// GET: All users
app.get('/users', (req, res) => {
  res.json(users);
});

// GET: Single user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (user) res.json(user);
  else res.status(404).json({ message: 'User not found' });
});

// POST: Add new user
app.post('/users', (req, res) => {
  const newUser = {
    id: Date.now(),
    name: req.body.name
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT: Replace entire user object
app.put('/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);
  if (index !== -1) {
    users[index] = { id: users[index].id, name: req.body.name };
    res.json(users[index]);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});


// PATCH: Update only part of user
app.patch('/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (user) {
    Object.assign(user, req.body); // Only update what's sent
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

// DELETE: Remove user
app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.json({ message: 'User deleted' });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
