import Button from '@mui/material/Button'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { FaArrowAltCircleRight } from "react-icons/fa";
import { FaArrowAltCircleDown } from "react-icons/fa";
import { MyContext } from './MyContext';


function Header() {

  const [active , setactive] = useState(null);
  const context = useContext(MyContext);

  const handleActive = (id) => {

    setactive(prev => (prev === id ? null : id))
      }

  console.log("active" , active);
  const navigation = useNavigate();

  const handleLogOut = () => {

    localStorage.setItem("userid" , null)
  }
  return (
  <div className='container-fluid header border no-print'>
           <div className='row border'>
            <div className='col-sm-12 col-md-12 col-lg-12 border'>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="/">Home Page</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-2">
        {context.userid === "1" ? 
        <li class="nav-item newmainmanue">
          <Button onClick={() => handleActive(0)}>Billing            
          </Button>
          <ul className={`submanue ${active === 0 ? 'active' :  ''}`}>
            <li className='list-unstyled'>
              <Button onClick={() => {navigation('/billinglist');setactive(false)}}>Bill Details</Button>
              <Button onClick={() => {navigation('/billedit');setactive(false)}}>Update Bill</Button>               
              <Button onClick={() => {navigation('/newbillingclient');setactive(false)}}>Add New Client</Button>
              <Button onClick={() => {navigation('/billgenerate');setactive(false)}}>Bill Generate</Button>
            </li>
          </ul>
        </li> :
        ''}
         <li class="nav-item newmainmanue">
          <Button onClick={() => handleActive(1)}>Plots</Button>
          <ul className={`submanue ${active === 1 ? 'active' : ''}`}>
            <li className='list-unstyled'>
              <Button onClick={() => {navigation('/plotsdetail');setactive(false)}}>Plots Detail</Button>             
            </li>
          </ul>
        </li>
        <li class="nav-item newmainmanue">
          <Button onClick={() => handleActive(2)}>Client</Button>
          <ul className={`submanue ${active === 2 ? 'active' :  ''}`}>
            <li className='list-unstyled'>
              <Button onClick={() => {navigation('/clientsinfo');setactive(false)}}>Clients</Button>             
            </li>
          </ul>
        </li>
        <li class="nav-item newmainmanue">
          <Button onClick={() => handleActive(3)}>Nominees</Button>
          <ul className={`submanue ${active === 3 ? 'active' : ''}`}>
            <li className='list-unstyled'>
              <Button onClick={() => {navigation('/nomineedetails');setactive(false)}}>Nominees</Button>             
            </li>
          </ul>
        </li>
        {
          context.userid === "1" ?  <li class="nav-item newmainmanue">
          <Button onClick={() => handleActive(4)}>Booking</Button>
          <ul className={`submanue ${active === 4 ? 'active' : ''}`}>
            <li className='list-unstyled'>
              <Button onClick={() => {navigation('/bookingform');setactive(false)}}>Boooking Details</Button>
              <Button onClick={() => {navigation('/membertransfer');setactive(false)}}>Member Transfer</Button>
            </li>
          </ul>
        </li> : ''
        }
         <li class="nav-item newmainmanue">
          <Button onClick={() => handleActive(5)}>Reports</Button>
          <ul className={`submanue ${active === 5 ? 'active' : ''}`}>
            <li className='list-unstyled'>
              <Button onClick={() => {navigation('/onebillreport');setactive(false)}}>Single Bill Report</Button>
              <Button onClick={() => {window.open('/billreport' , '_blank');setactive(false)}}>Monthly Bills</Button>
              <Button onClick={() => {navigation('/billingledger');setactive(false)}}>Client Ledger</Button>
              <Button onClick={() => {navigation('/defaulters');setactive(false)}}>Old Defaulters</Button>
              <Button onClick={() => {navigation('/monthlydefaulters');setactive(false)}}>New Defaults</Button>
              <Button onClick={() => {navigation('/yearlyledger');setactive(false)}}>Yearly Ledger</Button>
            </li>
          </ul>
        </li>

         <li class="nav-item newmainmanue">
          <Button onClick={() => handleActive(6)}>Single Transfer Rep</Button>
          <ul className={`submanue ${active === 6 ? 'active' : ''}`}>
            <li className='list-unstyled'>
              <Button onClick={() => {navigation('/transfersheetsingle');setactive(false)}}>Transfer Sheet</Button>
              <Button onClick={() => {navigation('/bookingsheetsingle');setactive(false)}}>Booking Sheet</Button>
              <Button onClick={() => {navigation('/affidavitsinglefront');setactive(false)}}>Affidavit Front Sheet</Button>
              <Button onClick={() => {navigation('/affidavitbacksingle');setactive(false)}}>Affidavit Back Sheet</Button>
              <Button onClick={() => {navigation('/affidavita4page');setactive(false)}}>Affidavit A4</Button>
              <Button onClick={() => {navigation('/buyeraffidavit');setactive(false)}}>Buyer Affidavit</Button>
              <Button onClick={() => {navigation('/selleraffidavit');setactive(false)}}>Seller Affidavit</Button>
            </li>
          </ul>
        </li>
          <li class="nav-item">
          <Button className='logoutbutton'><Link onClick={handleLogOut} to="/">Log Out</Link></Button>
        </li>
       
       

      </ul>     
    </div>
  </div>
</nav>
                </div>
                </div>
                </div>
  )
}

export default Header
