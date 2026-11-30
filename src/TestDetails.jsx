import React from 'react'

function TestDetails() {
  return (
   <>
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        

      <form onSubmit={handleSubmit} className="p-4 shadow bg-white rounded" style={{width:"350px"}}>

        <h4 className="text-center mb-4">Login</h4>

        <div className="mb-3">
          <label className="form-label">New Password</label>
          <input
            type="password"
            name="UserName"           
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
   </>
  )
}

export default TestDetails