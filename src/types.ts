export interface User {
  id: number | string;
  username: string;
  name: string;
  role: 'admin' | 'customer';
}

export interface Package {
  id: number | string;
  name: string;
  data_amount: string;
  price: number;
  validity: string;
  description: string;
}

export interface Transaction {
  id: number | string;
  userId: number | string;
  packageId: number | string;
  amount: number;
  timestamp: string;
  package_name: string;
  data_amount: string;
  user_name: string;
}
