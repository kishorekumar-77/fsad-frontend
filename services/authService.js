export function login({ email }) {
  return Promise.resolve({
    id: 1,
    name: 'Alex Green',
    email,
    role: email.includes('admin') ? 'admin' : 'user'
  });
}

export function register({ name, email }) {
  return Promise.resolve({
    id: 2,
    name,
    email,
    role: 'user'
  });
}

