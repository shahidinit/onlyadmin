import React, { useContext, useEffect, useState } from 'react';
import { MyContext } from '../../MyContext';
import axiosInstance from '../../api/axiosInstance';
import { Link, useNavigate } from 'react-router';


function ConfirmPassword() {

     const context = useContext(MyContext);
      const navigation = useNavigate();
      const [friendname , setfriendname] = useState("");

      const GetName = () => {

        axiosInstance.get(`/api/admin/users/getfriendname/${localStorage.getItem("username2")}`).
        then((res) => {

          setfriendname(res.data.Data[0].FriendName.slice(0,2));
          localStorage.setItem("friendname" , res.data.Data[0].FriendName);
         
        })
      }

       const [confirmname , setconfirmname] = useState("");
       const [username , setusername] = 
       useState(localStorage.getItem("username2"));

        const handleChangePassword = async () => {

            context.setactiveloader(true)

            try {

        const res = await axiosInstance.post('/api/admin/users/get-confirmuser',
          {username,confirmname});
          console.log("res" , res)

        if (res.data.success) {

            navigation("/changepassword");
            
            
        } else {

          alert(res.data.msg)
        }
                
            } catch (error) {

   if (error.response) {

      alert(error.response.data.msg)
    } else {

      alert('Server is not responding')
    }
                
            } finally {

                     context.setactiveloader(false)
            }

  }

     useEffect(() => {
        context.setheaderpage(false);
        GetName();
      }, []);

  return (
    <>
       <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        
      <form  className="p-4 shadow bg-white rounded" style={{width:"350px"}}>

        <h4 className="text-center mb-4">Secret Question</h4>

       <h6>Enter Name Your Childhood Friend Name</h6>

        <div className="mb-3">
          
          <input
            type="text"
            name="UserPassword"      
            value={confirmname}
            onChange={(e) => setconfirmname(e.target.value)}    
            className="form-control"
            placeholder="Friend Name"
            required
          />
        </div>

      
         <button onClick={handleChangePassword}
                 className='btn btn-dark mt-1'>
                 <Link 
                 style={{textDecoration: "none" , color: "#FFF"}}
                 to={""}>Confirm Name</Link></button>
            <div className='d-flex gap-1'>
                <h6>hint: </h6><span>{friendname}********</span>
            </div>
      </form>

     

    </div>
    </>
  )
}

export default ConfirmPassword