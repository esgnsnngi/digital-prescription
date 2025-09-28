interface BaseUser {
  email?: string;
  password: string;
  name: string;
  role: 'doctor' | 'patient' | 'medical';
}

interface PatientUser extends BaseUser {
  role: 'patient';
  uhid: string;
}

interface OtherUser extends BaseUser {
  role: 'doctor' | 'medical';
  email: string;
}

type User = PatientUser | OtherUser;

// Simulate a database using localStorage
export const registerUser = (user: OtherUser): boolean => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const exists = users.some((u: User) => 'email' in u && u.email === user.email);
  
  if (!exists) {
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }
  return false;
};

export const registerPatientUser = (user: PatientUser): boolean => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const exists = users.some((u: User) => 'uhid' in u && u.uhid === user.uhid);
  
  if (!exists) {
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }
  return false;
};

export const loginUser = (identifier: string, password: string): boolean => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find((u: User) => {
    if ('email' in u) {
      return u.email === identifier && u.password === password;
    } else {
      return u.uhid === identifier && u.password === password;
    }
  });

  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    return true;
  }
  return false;
};

export const getCurrentUser = (): User | null => {
  const userJson = localStorage.getItem('currentUser');
  return userJson ? JSON.parse(userJson) : null;
};