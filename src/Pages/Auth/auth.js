// src/api/auth.js
export const fakeUsers = [
  { username: "kminchelle", password: "0lelplR", name: "K Minchelle" },
  { username: "ashton", password: "0lelplR", name: "Ashton" },
];

// Login function
export const login = async (username, password) => {
  const user = fakeUsers.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    return { token: "fake-jwt-token", user };
  } else {
    throw new Error("Invalid username or password");
  }
};

// Signup function
export const signup = async (username, password) => {
  // Check if username already exists
  const exists = fakeUsers.find((u) => u.username === username);
  if (exists) throw new Error("Username already exists");

  // Create new user
  const newUser = { username, password, name: username };
  fakeUsers.push(newUser); // add to fake users

  // Automatically log in
  return { token: "fake-jwt-token", user: newUser };
};
