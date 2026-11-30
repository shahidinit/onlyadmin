import React from 'react'

function PopUp() {
  return (
     <div className='popupcontainer d-flex justify-content-center align-items-center'>
        <div className='popupbox d-flex align-items-center justify-content-center flex-column gap-4'>
        <h6>Do You Want Delete All Data</h6>
       <div className='d-flex gap-4'>
         <button style={{width: "100px"}} className='btn btn-primary'>Yes</button>
         <button style={{width: "100px"}} className='btn btn-danger'>No</button>
       </div>
        </div>
    </div>
  )
}

export default PopUp