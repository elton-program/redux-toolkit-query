import React from "react";
import { useGetUsersQuery } from "./app/features/UserSlice";
import "./App.css";
const App = () => {
  const {
    data: users,
    isError,
    isLoading,
    isFetching,
    isSuccess,
    error,
  } = useGetUsersQuery();
  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1>{error.message}</h1>;
  if(isSuccess)return <div className="box">
    {users.map((user) => (
      <div className="div">
        <h1 key={user.id}>{user.name}</h1>
      </div>
    ))} 
  </div>;
};

export default App;
