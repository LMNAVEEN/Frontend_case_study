import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const AddUser = () => {
  const navigate = useNavigate();
  const api = "https://jsonplaceholder.typicode.com/users";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newUser = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: { name: formData.company }
    };

    try {
      const res = await axios.post(api,newUser);

      console.log("User added:", res.data);
      alert("User added successfully!");

      navigate("/users");
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  return (
    <div className="container mt-4">

      <div className="mb-3">
        <Link to="/users" className="btn btn-primary">
          User List
        </Link>
      </div>

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Add User</h5>
        </div>

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                required
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                required
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input
                type="text"
                name="phone"
                className="form-control"
                required
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Company Name</label>
              <input
                type="text"
                name="company"
                className="form-control"
                required
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-success w-100">
              Add User
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default AddUser;