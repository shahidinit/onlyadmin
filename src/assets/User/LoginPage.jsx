import React, { useContext, useEffect, useState } from 'react';
import { MyContext } from '../../MyContext';
import axiosInstance from '../../api/axiosInstance';
import { Link, useNavigate } from 'react-router';
import { Button } from 'bootstrap';

function LoginPage() {

  const context = useContext(MyContext);
  const navigation = useNavigate();

  const [form, setForm] = useState({
    UserName: "adnan.pasha@ecommunity.pk",
    UserPassword: "",
    UserType: "User"
  });

  useEffect(() => {
    context.setheaderpage(false);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {

        const res = await axiosInstance.post('/api/admin/billing/login', form);

        if (res.data.success) {
          
            navigation('/billinglist');
            console.log("res" , res);
            localStorage.setItem("userid" , res.data.Data[0].UserId);
            localStorage.setItem("username" , res.data.Data[0].UserName);
            context.setloginstatus(res.data.Data[0].UserId);
           

        } else {

            alert(res.data.msg)
        }
        
    } catch (error) {

        if (error.response) {

            alert(error.response.data.msg);
            console.log("error" , error);
        } else {

            alert('Server is not responding')
        }
        
    }
  };

  const handleChangePassword = () => {

    if (form.UserName === "") {

      alert("Please Enter UserName");
      return;
    } else {

      navigation("confirmpassword");
       localStorage.setItem("username2" , form.UserName);
    }


  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <form onSubmit={handleSubmit} className="p-4 shadow bg-white rounded" style={{width:"350px"}}>

        <h4 className="text-center mb-4">Login</h4>

        <div className="mb-3">
          <label className="form-label">Username</label>
          <input
            type="email"
            name="UserName"
            value={form.UserName}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter username"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="UserPassword"
            value={form.UserPassword}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter password"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">User Type</label>
          <select
            name="UserType"
            value={form.UserType}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select User Type</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
         <button onClick={handleChangePassword}
          className='btn btn-dark mt-4'>
          <Link 
          style={{textDecoration: "none" , color: "#FFF"}}
          to={""}>Change Password</Link></button>

      </form>

     

    </div>
  );
}

export default LoginPage;