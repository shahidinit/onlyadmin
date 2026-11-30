// TransferForm.jsx
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext';
import dayjs from 'dayjs';
import axiosInstance from '../../api/axiosInstance';



const BookingSheetSingle = () => {

  const context = useContext(MyContext);
  const datetime = new Date().toLocaleDateString();

  const [buyerlist , setbuyerlist] = useState([]);


 const GetBuyerData = async () => {
    
        context.setactiveloader(true);
    
        try {
    
            const res = await axiosInstance.get(`/api/admin/booking/getbuyerdata`);
    
            if (res.data.success) {
    
                setbuyerlist(res.data.Data[0]); 
               
                }
            
        } catch (error) {
    
           if (error.response) {
  
             alert(error.response.data.msg)
         
           console.log(error)
          
           }
            
        } finally {
    
            context.setactiveloader(false);
          
            
        }
    
    }

                  console.log("buyerlist" , buyerlist);

  

   useEffect(() => {
  
          GetBuyerData();
          context.setheaderpage(true);
  
      },[]);

  return (
    <div className="container-fluid bookingform">
    <div>
     

       <div className='mt-4'>
       <div className='d-flex align-items-center justify-content-center flex-column'>
         <span>ecommunity</span>
        <h3>Reservation Form</h3>
       </div>
       <div className='d-flex justify-content-end'>
         <span className='font2'>Date: {datetime}</span>
       </div>
      </div>

      <div className='box1 d-flex flex-column align-items-center justify-content-center'>
       <div className='d-flex'>
         <div className='boxa d-flex justify-content-between p-1'>
        <span>Plot No:</span>
          <span>{buyerlist.plotno}</span>
        </div>

        <div className='boxb d-flex justify-content-between p-1'>
        <span>Plot Size:</span>
          <span>{buyerlist.plotno}-{buyerlist.block},{buyerlist.size} Sq-ft</span>
        </div>
       </div>

       <div className='d-flex'>
         <div className='boxc d-flex justify-content-between p-1'>
        <span>Block:</span>
          <span>{buyerlist.block}</span>
        </div>

        <div className='boxd d-flex justify-content-between p-1'>
        <span>Total Price:</span>
          <span >Rs.{Math.trunc(buyerlist.PlotPrice).toLocaleString()}/-</span>
        </div>
       </div>
      </div>

        <div className='mt-1 d-flex justify-content-between'>
    <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Name:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bname}</span>
    </div>
      </div>

        <div className='mt-1 d-flex justify-content-between'>
    <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Father/Husband Name:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bfatername}</span>
    </div>
      </div>

        <div className='mt-1 d-flex justify-content-between'>
    <div className='line1a d-flex align-items-center justify-content-start'>
    <span>CNIC/Passport No:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bcnic}</span>
    </div>
      </div>

        <div className='mt-4 d-flex justify-content-between'>
    <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Address:</span>
    </div>
    <div className='line1b d-flex align-items-center justify-content-center'>
    <span>{buyerlist.baddress}</span>
    </div>
      </div>

      
        <div className='mt-2 d-flex justify-content-between'>
    <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Phone No:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bcontact}</span>
    </div>

      <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Email Address:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bemail}</span>
    </div>
      </div>

       <div className='mt-2 d-flex justify-content-between'>
    <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Name of Nominee 01:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bnomineename}</span>
    </div>

      <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Relation:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bnomineerelation}</span>
    </div>
      </div>


 <div className='mt-2 d-flex justify-content-between'>
    <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Name of Nominee 02:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bnomineename2}</span>
    </div>

      <div className='line1a d-flex align-items-center justify-content-start'>
    <span>Relation:</span>
    </div>
    <div className='line1 d-flex align-items-center justify-content-center'>
    <span>{buyerlist.bnomineerelation2}</span>
    </div>
      </div>

      <table className='table table-bordered table-striped table-responsive mt-4'>
        <thead>
            <tr className='border-0'>
                <h6>Payment Scheduale</h6>
            </tr>
            <tr>
                <th>Remarks</th>
                <th>Percentage</th>
                <th>Amount</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td className='text-center'>{buyerlist.remarks5}</td>
                <td className='text-center'>{buyerlist.psinst5}</td>
                <td className='text-center'>{Math.trunc(buyerlist.pamount5).toLocaleString()}</td>
            </tr>
            <tr>
                <td className='text-center'>-</td>
                <td className='text-center'>-</td>
                <td className='text-center'>-</td>
            </tr>
            <tr>
                <td className='text-center'>-</td>
                <td className='text-center'>-</td>
                <td className='text-center'>-</td>
            </tr>
            <tr>
                <td className='text-center'>-</td>
                <td className='text-center'>-</td>
                <td className='text-center'>-</td>
            </tr>

            <tr>
                <td className='text-center'></td>
                <td className='text-center'><h6>Total</h6></td>
                <td className='text-center'><h6>{Math.trunc(buyerlist.pamount5).toLocaleString()}</h6></td>
            </tr>
        </tbody>
      </table>

      
        <div className='signature d-flex justify-content-between'>
   <div className='pline1'>
<span className='font2'>Sold By</span>
   </div>

   

    <div className='pline1'>
<span className='font2'>Client's Signature</span>
   </div>
  
      </div>
    </div>
    </div>
  );
};

export default BookingSheetSingle;