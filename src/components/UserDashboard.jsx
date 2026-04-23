import { useEffect, useState } from "react";
import {Link}  from "react-router-dom";
import axios from "axios";

const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");


  const api = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(api);
        setUsers(res.data);
      } catch (err) {
        console.log("API Canot be called");
      }
    };
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${api}/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="container mt-4">

      <div className="mb-3">
        <Link to="/add-user" className="btn btn-success">
          Add User
        </Link>
      </div>

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Users List</h5>
        </div>

        <div className="card-body">

          {errorMsg && (
            <div className="alert alert-danger">{errorMsg}</div>
          )}

          <table className="table table-bordered table-hover text-center">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.company?.name}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
};

export default UserDashboard;