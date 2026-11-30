import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../App';
import dayjs from 'dayjs';
import axiosInstance from '../../api/axiosInstance';
import { useNavigate } from 'react-router';
import TestDetails from '../../TestDetails';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { FaCaretDown } from "react-icons/fa";


function NewTemplate() {

    const context = useContext(MyContext);
    const navigate = useNavigate();
    const [mydropdown , setmydropdown] = useState(false)
    const [Isfile , setIsfile] = useState('');
    const [NomineeName , setNomineeName] = useState('TestName2')


useEffect(() => {

  if (context.FileAvail) {

    setIsfile("Yes");
  } else {

    setIsfile("No")
  }


},[])

const [formfields , setformfields] = useState({

   ClientId: '',
  BookingID: context.bookingid,
  RegNo: '',
  Block: '',
  PlotNo: '',
  PlotType: '',
  PlotStatus: '',
  FirstName: '',
  FatherName: '',
  HusbandName: '',
  ContactNo: '',
  PlotSize: '',
  DOB: '',
  CNIC: '',
  BookingDate: '',
  RegistryDate: '',
  ClintAddress: '',
  CityName: '',
  StatusID: '',
  PlotPrice: '',
  PlotPriceDue: '',
  PlotPriceRec: '',
  PlotSurcharge: '',
  Gender: '',
  FileLink: '',
  FileAvail: '', 
  IsRegLetter: '',
});




const handleOnChange = (e) => {

const value = e.target.value;
const name = e.target.name;

setformfields((prev) => ({

    ...prev , [name] : value
}))

}

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // Send both requests
    await axiosInstance.post('/api/admin/clients/client-create', formfields);
    await axiosInstance.post('/api/admin/nominee/nominee-create', { NomineeName });

    // If both succeed
    alert("Data Added");
    navigate('/clientsinfo');

  } catch (error) {
    console.error("Error adding data:", error);
    alert("Data Not Added — please check console for details");
  }
};

const handleYes = () => {

 setIsfile("Yes")
 setformfields((prev) => ({

    ...prev , FileAvail : true
  }))
  setmydropdown(false)
}

const handleNo = () => {

  setIsfile("No")
  setformfields((prev) => ({

    ...prev , FileAvail : false
  }))
  setmydropdown(false)
}

  return (
    <>
     <div className='container-fluid mt-4 border p-5'>
           <div className='row'>
            <div className='col-sm-12 col-md-12 col-lg-12'>
          <form onSubmit={handleSubmit} className='d-flex flex-column gap-2'>
      <div className='row'>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Booking ID</label>
            <input type="text" value={formfields.BookingID} name='BookingID' onChange={handleOnChange} placeholder='Booking ID' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Registration No</label>
            <input type="text" value={formfields.RegNo} name="RegNo" onChange={handleOnChange} placeholder='Reg No' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Block</label>
            <input type="text" value={formfields.Block} name="Block" onChange={handleOnChange} placeholder='Block' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Plot No</label>
            <input type="text" value={formfields.PlotNo} name="PlotNo" onChange={handleOnChange} placeholder='Plot No' />
          </div>
        </div>
      </div>
    
      <div className='row'>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Plot Type</label>
            <input type="text" value={formfields.PlotType} name="PlotType" onChange={handleOnChange} placeholder='Plot Type' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Plot Status</label>
            <input type="text" value={formfields.PlotStatus} name="PlotStatus" onChange={handleOnChange} placeholder='Plot Status' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Client First Name</label>
            <input type="text" value={formfields.FirstName} name="FirstName" onChange={handleOnChange} placeholder='First Name' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Father Name</label>
            <input type="text" value={formfields.FatherName} name="FatherName" onChange={handleOnChange} placeholder='Father Name' />
          </div>
        </div>
      </div>
    
      <div className='row'>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Husband Name</label>
            <input type="text" value={formfields.HusbandName} name="HusbandName" onChange={handleOnChange} placeholder='Husband Name' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Contact No</label>
            <input type="text" value={formfields.ContactNo} name="ContactNo" onChange={handleOnChange} placeholder='Contact No' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Plot Size</label>
            <input type="text" value={formfields.PlotSize} name="PlotSize" onChange={handleOnChange} placeholder='Plot Size' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Date of Birth</label>
            <input type="date" value={dayjs(formfields.DOB).format('YYYY-MM-DD')} name="DOB" onChange={handleOnChange} />
          </div>
        </div>
      </div>
    
      <div className='row'>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">CNIC</label>
            <input type="text" value={formfields.CNIC} name="CNIC" onChange={handleOnChange} placeholder='CNIC' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Booking Date</label>
            <input type="date" value={dayjs(formfields.BookingDate).format('YYYY-MM-DD')} name="BookingDate" onChange={handleOnChange} />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Registry Date</label>
            <input type="date" value={dayjs(formfields.RegistryDate).format('YYYY-MM-DD')} name="RegistryDate" onChange={handleOnChange} />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Address</label>
            <input type="text" value={formfields.ClientAddress} name="ClintAddress" onChange={handleOnChange} placeholder='Address' />
          </div>
        </div>
      </div>
    
      <div className='row'>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">City Name</label>
            <input type="text" value={formfields.CityName} name="CityName" onChange={handleOnChange} placeholder='City' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Status ID</label>
            <input type="text" value={formfields.StatusID} name="StatusID" onChange={handleOnChange} placeholder='Status ID' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Plot Price</label>
            <input type="text" value={formfields.PlotPrice} name="PlotPrice" onChange={handleOnChange} placeholder='Plot Price' />
          </div>
        </div>
        <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Plot Price Due</label>
            <input type="text" value={formfields.PlotPriceDue} name="PlotPriceDue" onChange={handleOnChange} placeholder='Due' />
          </div>
        </div>
      </div>
    
      <div className='row'>
        <div className='col-sm-4 col-md-4 col-lg-4'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Plot Price Received</label>
            <input type="text" value={formfields.PlotPriceRec} name="PlotPriceRec" onChange={handleOnChange} placeholder='Received' />
          </div>
        </div>
       <div className='col-sm-4 col-md-4 col-lg-4'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Plot Surcharge</label>
            <input type="text" value={formfields.PlotSurcharge} name="PlotSurcharge" onChange={handleOnChange} placeholder='Surcharge' />
          </div>
        </div>
        
        {/* <div className='col-sm-3 col-md-3 col-lg-3'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">Gender</label>
            <input type="text" value={formfields.Gender} name="Gender" onChange={handleOnChange} placeholder='Gender' />
          </div>
        </div> */}
       <div className='col-sm-4 col-md-4 col-lg-4'>
          <div className='d-flex flex-column myinputgroup'>
            <label htmlFor="">File Link</label>
            <input type="text" value={formfields.FileLink} name="FileLink" onChange={handleOnChange} placeholder='File Link' />
          </div>
        </div>
      </div>
    
      <div className='row'>
         <div className='col-sm-4 col-md-4 col-lg-4 dropdowncontainer gap-2' >    
          <div>
            <label htmlFor="">Is Registration Letter</label>
            </div>      
               <div className='customselect' onClick={() => setmydropdown(!mydropdown)}>
       <div className='mainselect'>
         <input type="text" value={Isfile} name='FileAvail' onChange={handleOnChange} />
         <div className='dropdownsvg'  >
          <FaCaretDown />
         </div>
       </div>
        <ul className={`mydropdown ${mydropdown ? "active" : ""}`}>
          <li onClick={handleYes}>
            Yes
          </li>
          <li onClick={handleNo}>
            No
          </li>
        </ul>
      </div>
                </div>  
  
            
        
         <div className='col-sm-4 col-md-4 col-lg-4 boxcontainer mt-4'>          
                <FormControl sx={{ m: 1, minWidth: 200 }} size="small" className='myselectbox'>
      <InputLabel id="demo-select-small-label2">Gender</InputLabel>
      <Select
        labelId="demo-select-small-label2"
        id="demo-select-small2"
        label="Age2"
        value={formfields.Gender}
        name='Gender'
        onChange={handleOnChange}
      >
      
        <MenuItem value={"Female"}>Female</MenuItem>  
        <MenuItem value={"Male"}>Male</MenuItem>             
      </Select>
    </FormControl>
                </div>  
      </div>         
      <button type='submit' className='btn btn-primary mt-4'>Create</button>
    </form>


    
    
            </div>
    
           </div>
            </div>

        
    </>
  )
}

export default NewTemplate