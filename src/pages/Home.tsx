import { getUsers } from '../features/users/usersApi.ts';

export const Home = () => {
  getUsers();
  return (
    <>
      <span>Home</span>
    </>
  );
};
