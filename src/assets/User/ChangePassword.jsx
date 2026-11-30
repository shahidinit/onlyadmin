import React, { useContext, useEffect, useState } from 'react';
import { MyContext } from '../../MyContext';
import axiosInstance from '../../api/axiosInstance';
import { Link, useNavigate } from 'react-router';

function ChangePassword() {

  const context = useContext(MyContext);
  const navigation = useNavigate();

  const [form, setForm] = useState({
    UserName: "",
    UserPassword: "",
    UserType: "User",
    ConfirmName: ""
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

        context.setactiveloader(true);
    
    try {

      if (form.UserPassword !== form.UserName) {

        alert("Password Not Matched");
        return
      }

        const res = await 
        axiosInstance.put(`/api/admin/users/updatepassword/${localStorage.getItem("username2")}`, form);

        if (res.data.success) {
          
          alert(res.data.msg);
          navigation("/");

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
        
    } finally {

          context.setactiveloader(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        

      <form onSubmit={handleSubmit} className="p-4 shadow bg-white rounded" style={{width:"350px"}}>

        <h4 className="text-center mb-4">Change Password</h4>

         <h6>Change Your Childhood Friend Name</h6>

        <div className="mb-3">
          
          <input
            type="text"
            name="ConfirmName"      
            value={form.ConfirmName}
            onChange={handleChange}    
            className="form-control"
            placeholder="Friend Name"
            required
          />
        </div>


        <div className="mb-3">
          <label className="form-label">New Password</label>
          <input
            type="password"
            name="UserName"
            value={form.UserName}
            onChange={handleChange}
            className="form-control"
            placeholder="New Password"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            name="UserPassword"
            value={form.UserPassword}
            onChange={handleChange}
            className="form-control"
            placeholder="Confirm Password"
            required
          />
        </div>

      
        <button type="submit" className="btn btn-primary w-100">
          Change Password
        </button>

      </form>

     

    </div>
  );
}

export default ChangePassword;