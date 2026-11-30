// TransferForm.jsx
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext';
import dayjs from 'dayjs';
import axiosInstance from '../../api/axiosInstance';



const AffidavitFrontSingle = () => {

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
    <div className="container-fluid affidavitform">
    <div>
     
            <div className='d-flex justify-content-end'>
         <span className='font2'>Date: {dayjs(datetime).format("MMMM DD, YYYY")}</span>
       </div>


       <div className='affidavit'>
       <div className='d-flex align-items-center justify-content-center flex-column'>
        <h3>AFFIDAVIT</h3>
       </div>
      </div>
      </div>

        <div>
<div>
    <p>
        I {buyerlist.FirstName} {buyerlist.SellerRelation} {buyerlist.FatherName}  
        having CNIC #: {buyerlist.CNIC} have booked a 
        Plot No {buyerlist.plotno}-{buyerlist.block},{buyerlist.size} Sq-ft in ecommunity Housing and paid total 
        amount of Rs.{Math.trunc(buyerlist.PlotPrice).toLocaleString()}/- . Now you are requested to please transfer the ownership 
        of this Plot to {buyerlist.bname} {buyerlist.BuyerRelation} {buyerlist.bfatername} having CNIC #: {buyerlist.bcnic}, 
        From now onward {buyerlist.bname} {buyerlist.BuyerRelation} {buyerlist.bfatername} will be responsible for all matters related to this Plot.<br/><br/>

I hereby undertake that in fututre I will not have any concern/claim with Plot No {buyerlist.plotno}-{buyerlist.block},{buyerlist.size}. <br/><br/><br/>



Thanking you,<br/><br/><br/>





Signature:<br/><br/><br/>





Thumb Impression:<br/><br/><br/>




Date:
    </p>
</div>
  
      </div>
    </div>

  );
};

export default AffidavitFrontSingle;