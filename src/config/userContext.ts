export class UserContext {
  userId: string;
  loginId: string;
  role: string;
  permissions: string[];
  departmentId: number;
  departmentName: string;
  postId: number;
  postName: string;
  userDetails: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
  };
}

