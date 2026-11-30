// TransferForm.jsx
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext';
import dayjs from 'dayjs';
import axiosInstance from '../../api/axiosInstance';



const BuyerAffidavit = () => {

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
     
          

       <div className='affidavit'>
       <div className='d-flex align-items-center justify-content-center flex-column'>
        <h3>AFFIDAVIT / UNDERTAKING<br/><br/></h3>
       </div>
      </div>
      </div>

        <div>
<div>
    <p>
      I <b>{buyerlist.bname},{buyerlist.BuyerRelation} {buyerlist.bfatername}</b> 
      resident of Sheikhupura having 
      CNIC # <b>{buyerlist.bcnic}</b><br/> do 
      hereby solemnly affirm, declare and undertake that: <br/>
1)	I shall commence construction on 
Plot No. <b>{buyerlist.plotno}-{buyerlist.block},{buyerlist.size}</b> located in 
Ecommunity Housing, Sheikhupura, only after the execution and registration of the 
Sale Deed from the office of the Sub-Registrar, Sheikhupura. If I begin construction prior
 to the registration of the Sale Deed, I shall bear full and sole responsibility for any
  consequences arising therefrom. This includes, but is not limited to, visits, penalties,
   fines, or any other action by the Sub-Registrar Office or any related authority. In such 
   a scenario, Pebbles Pvt. Ltd. and EMS shall stand fully absolved of any liability and 
   indemnified against any loss, claim, or proceedings.<br/>
2)	In the event that the plot valuation, as recorded in the Sale Deed, exceeds 
Rs. 5,000,000/-, I shall provide a Pay Order in favor of Pebbles Pvt. Ltd. for the 
amount required for the registration of the Sale Deed with the Sub-Registrar Office. 
This amount shall be refundable upon successful registration of the Sale Deed, subject 
to the absence of any objection from any concerned or competent authority. <br/>
3) I hereby declare that in case of any error or discrepancy in my name, father's name, 
husband's name, or relationship mentioned in the Punjab land records or sales deed, 
i shall be solely responsible for rectifying the same at my own expense and on a 
priority basis."<br/>
4)I undertake to bear and pay any additional withholding tax or other amounts as may 
be demanded by any taxing or competent authority in relation to the sale or registration 
of the said property.<br/>
5)This undertaking shall be binding upon me, my legal heirs, successors in interest,
 and permitted assigns, without limitation.<br/>
Deponent:<br/><br/>

<b>{buyerlist.bname}</b><br/>
CNIC: {buyerlist.bcnic}<br/>
Date: {datetime}
    </p>
</div>
  
      </div>
    </div>

  );
};

export default BuyerAffidavit;