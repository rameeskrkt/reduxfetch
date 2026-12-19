import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "../src/features/users/UserSlice";
import  { useEffect } from "react";

function App() {

  const dispatch = useDispatch();

  const { users, loading, error } = useSelector(
    (state) => state.user
  );

  useEffect(() => {
    dispatch(fetchUser());
  }, [dispatch]);

if(loading) return <h2>Loading...</h2>
  

  if (error) return <h2>Something went wrong</h2>;
  

  return (
    <div>
      <h1>Pin Code Fetching</h1>

      {users.map((item, index) => (
        <div key={index}>
          <h2>{item.Name}</h2>
          <p>{item.Description}</p>
          <p>{item.BranchType}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
