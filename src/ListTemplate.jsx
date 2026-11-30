import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import Rating from '@mui/material/Rating';
import { IoMdEye } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Button from '@mui/material/Button';
import { IoMdCreate } from "react-icons/io";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Pagination from '@mui/material/Pagination';
import { Link } from 'react-router';
import axiosInstance from '../../api/axiosInstance'
import { Balance, CleaningServices } from '@mui/icons-material';
import dayjs from 'dayjs'
import { MyContext } from '../../App';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};


function ListTemplate() {

     
const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


    
    const [search , setsearch] = useState(''); 

   
const handleChange = (event, value) => { setcurrentpage(value); setsearch('') };

const searchOnChange = (e) => {
    setsearch(e.target.value);
    setcurrentpage(1);
}


  return (
    <>
   
    <div className='container-fluid clientdetailcontainer'>
      
<div className='row d-flex align-items-center justify-content-center mt-3'>           
               <div className='col-sm-6 col-md-6 col-lg-6 searchbar'>
 <input type="text" placeholder='Search Registration Number / Client Name' 
 value={search} onChange={searchOnChange} />
                
              </div>   

              <div className='col-sm-2 col-md-2 col-lg-2 boxcontainer'>
                <FormControl sx={{ m: 1, minWidth: 200 }} size="small" className='myselectbox'>
      <InputLabel id="demo-select-small-label">Records Per Page</InputLabel>
      <Select
        labelId="demo-select-small-label"
        id="demo-select-small"
        label="Age"
      >
        <MenuItem value={5}>5</MenuItem>
        <MenuItem value={10}>10</MenuItem>
        <MenuItem value={50}>50</MenuItem>
        {/* <MenuItem value={completdata}>ALL</MenuItem> */}
      </Select>
    </FormControl>
                </div>  

                <div className='col-sm-2 col-md-2 col-lg-2 boxcontainer'>
                <FormControl sx={{ m: 1, minWidth: 200 }} size="small" className='myselectbox'>
      <InputLabel id="demo-select-small-label">Pages</InputLabel>
      <Select
        labelId="demo-select-small-label"
        id="demo-select-small"
        label="Age"
      >
         <MenuItem value={5}>5</MenuItem>
        <MenuItem value={10}>10</MenuItem>
        <MenuItem value={50}>50</MenuItem>
       </Select>
    </FormControl>
                </div>   
                 <div className='col-sm-1 col-md-1 col-lg-1 boxcontainer'>
              <Link to={"/"}><Button className='createbtn'>Create</Button></Link>
                 </div>
                <div className='col-sm-1 col-md-1 col-lg-1 boxcontainer'>
                    {/* <Button className='deleteallbtn' onClick={handleDeleteAll}>Delete All</Button> */}
                    <Button className='deleteallbtn'>Delete All</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box>
         <div className='popupbox d-flex align-items-center justify-content-center flex-column gap-4'>
        <h6>Do You Want Delete All Data</h6>
       <div className='d-flex gap-4'>
         <button style={{width: "100px"}} className='btn btn-primary'>Yes</button>
         <button onClick={handleClose} style={{width: "100px"}} className='btn btn-danger'>No</button>
       </div>
        </div>
        </Box>
      </Modal>
                </div>

            </div>

     <div className='row mt-3 tablesectionclients'>
                <div className='col-sm-12 col-md-12 col-lg-12'>
          <table className='table table-responsive table-bordered'>
            <thead>
            <tr>
              <th><input type="checkbox" /></th>
              <th>Actions</th>
              <th>Sr#</th>
              <th>Reg Number</th>
              <th>First Name</th>
              <th>Father Name</th>
              <th>Husband Name</th>
              <th>NIC</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Address</th>
              <th>Contact</th>
              <th>City</th>
                      
            </tr>
            </thead>
            <tbody>           
                <tr>
             <td><input type="checkbox" /></td>             
         <td>
        <div className='btnwrapper'>
            <Button><IoMdEye className='btnviewdark'/></Button>
                <Button>
                  <FaEdit className='btneditdark'/></Button>
                <Button>
                    <MdDelete className='btndeletedark'/></Button>
        </div>
         </td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
         <td>{client}</td>
        
              </tr>          
            
            </tbody>
          </table>
           </div>
           </div>
           <div className='row mt-4'>
            <div className='col-md-12 col-lg-12 col-sm-12 d-flex align-items-center justify-content-center'>
            <Pagination count={4} color="primary" />
            </div>

           </div>
    </div>
    </>
  )
}

export default ListTemplate