
import './App.css'
import { Route, Routes } from 'react-router'
import Home from './Home'

import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header'

import { MyContext } from './MyContext';
import Test from './assets/Test';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { useState } from 'react';
import BillingUpdate from './assets/BillingNew/BillingUpdate';
import LoginPage from './assets/User/LoginPage';
import BillingList from './assets/BillingNew/BillingList';
import BillGenerate from './assets/BillingNew/BillGenerate';
import BillReport from './assets/BillingNew/BillReport';
import OneBillReport from './assets/BillingNew/OneBill';
import NewBillingClient from './assets/BillingNew/NewBillingClient';
import BillEdit from './assets/BillingNew/BillEdit';
import BillingLedger from './assets/BillingNew/BillingLedger';
import Defaulters from './assets/BillingNew/Defualters';
import YearlyLedger from './assets/BillingNew/YearlyLedger';
import BookingForm from './assets/Booking/BookingForm';
import MemberTransferForm from './assets/Booking/MemberTransferForm';
import TransferSheetSingle from './assets/Booking/TransferSheetSingle';
import BookingSheetSingle from './assets/Booking/BookingSheetSingle';
import AffidavitFrontSingle from './assets/Booking/AffidavitFrontSingle';
import AffidavitBackSingle from './assets/Booking/AffidavitBackSingle';
import AffidavitA4Page from './assets/Booking/AffidavitA4Page';
import BuyerAffidavit from './assets/Booking/BuyerAffidavit';
import SellerAffidavit from './assets/Booking/SellerAffidavit';
import ChangePassword from './assets/User/ChangePassword';
import ConfirmPassword from './assets/User/ConfirmPassword';
import MonthlyDefaulters from './assets/BillingNew/MonthlyDefaulters';




function App() {

  

const [activeblackscreen , setactiveblackscreen] = useState(false);
  const [activeloader , setactiveloader] = useState(false);
  const [headerpage , setheaderpage] = useState(true);
  const [loginstatus , setloginstatus] = useState();
  const userid = localStorage.getItem("userid");

  /////////////////////////////////////////////////////Billing Context////////////////////////////////////////////////////

      const values = {activeblackscreen , 
        setactiveblackscreen,activeloader , 
        setactiveloader,
        headerpage , setheaderpage,
        loginstatus , setloginstatus,userid
};


  return (
    <>
    <MyContext.Provider value={values}>
      <div className={`blackscreen ${activeblackscreen ? 'active' : ''}`}>
              </div>

               <div className={`blackscreen2 ${activeloader ? 'active2' : ''}`}>
         <Box sx={{ display: 'flex' }}>
        
      <CircularProgress />
    </Box>
              </div>
      <div className='container-fluid border'>  
         
      {headerpage && <Header/>}
      <Routes>
         <Route path="/" exact={true} element={<LoginPage />} />
    <Route path="/billinglist" exact={true} element={<BillingList />} />
    <Route path="/billingupdate" exact={true} element={<BillingUpdate />} />
    <Route path="/test" exact={true} element={<Test />} />
     <Route path="/billgenerate" exact={true} element={<BillGenerate />} />
     <Route path="/billreport" exact={true} element={<BillReport />} />
     <Route path="/onebillreport" exact={true} element={<OneBillReport />} />
     <Route path="/newbillingclient" exact={true} element={<NewBillingClient />} />
     <Route path="/billedit" exact={true} element={<BillEdit />} />
     <Route path="/billingledger" exact={true} element={<BillingLedger />} />
     <Route path="/defaulters" exact={true} element={<Defaulters />} />
     <Route path="/monthlydefaulters" exact={true} element={<MonthlyDefaulters />} />
     <Route path="/yearlyledger" exact={true} element={<YearlyLedger />} />
     <Route path="/bookingform" exact={true} element={<BookingForm />} />
     <Route path="/membertransfer" exact={true} element={<MemberTransferForm />} />
     <Route path="/transfersheetsingle" exact={true} element={<TransferSheetSingle />} />
     <Route path="/bookingsheetsingle" exact={true} element={<BookingSheetSingle />} />
     <Route path="/affidavitsinglefront" exact={true} element={<AffidavitFrontSingle />} />
     <Route path="/affidavitbacksingle" exact={true} element={<AffidavitBackSingle />} />
     <Route path="/affidavita4page" exact={true} element={<AffidavitA4Page />} />
     <Route path="/buyeraffidavit" exact={true} element={<BuyerAffidavit />} />
     <Route path="/selleraffidavit" exact={true} element={<SellerAffidavit />} />
     <Route path="/changepassword" exact={true} element={<ChangePassword />} />
     <Route path="/confirmpassword" exact={true} element={<ConfirmPassword />} />
     

   
      </Routes>
    </div>
    </MyContext.Provider>
    </>
  ) 
}

export default (App)
export {MyContext}
