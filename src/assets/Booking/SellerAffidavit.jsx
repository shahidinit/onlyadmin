// TransferForm.jsx
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext';
import dayjs from 'dayjs';
import axiosInstance from '../../api/axiosInstance';



const SellerAffidavit = () => {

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
    <div className="container-fluid affidavitformseller">
    <div>
     
          

       <div className='affidavit'>
       <div className='d-flex align-items-center justify-content-center flex-column'>
        <h6>AFFIDAVIT FOR TRANSFER OF PLOT OWNERSHIP AND PAYMENT OF ADVANCE TAX<br/><br/></h6>
       </div>
      </div>
      </div>

        <div>
<div>
    <p>
     I, <b>{buyerlist.FirstName} {buyerlist.SellerRelation} {buyerlist.FatherName}</b>, 
     CNIC No. <b>{buyerlist.CNIC}</b>,
      resident of Sheikhupura, in full possession<br/>
      of my faculties and without coercion, do hereby solemnly affirm, declare, and undertake as 
      follows:<br/><br/>

1.	That I am the sole and lawful allottee and beneficial owner of 
Plot No.
<b>{buyerlist.plotno}-{buyerlist.block},{buyerlist.size}</b>
 ,situated 
in ecommunity Housing, Sheikhupura, allotted to me by Pebbles Pvt. Ltd. (hereinafter 
referred to as 
the "Company").<br/>
2.	That I have, through a legally valid and binding transaction, sold and transferred 
all my rights, title, and interest in the aforementioned plot to Mr. <b>{buyerlist.bname}, 
{buyerlist.BuyerRelation} of {buyerlist.bfatername}</b> , CNIC No. <b>{buyerlist.bcnic}</b>, resident of Sheikhupura (hereinafter 
referred to as the "Buyer"), for full and final consideration, as mutually settled 
 and received at my end.<br/>
3.	That there are no outstanding financial dues, encumbrances, claims, or litigation
 pending in respect of the said plot. I affirm that I have received the total sale 
 consideration amount from the Buyer and have relinquished all rights in favor of the Buyer.<br/>
4.	That I have no objection whatsoever if the Company transfers and records the 
ownership of Plot No. <b>{buyerlist.plotno}-{buyerlist.block},{buyerlist.size}</b> 
in the name of Mr. <b>{buyerlist.bname}</b>,
 subject to its rules and bylaws.<br/>
5.	That I have voluntarily and willingly paid the applicable Advance Tax under 
Section 236-C of the Income Tax Ordinance, 2001, to Pebbles Pvt. Ltd., which shall
 act as the withholding agent in accordance with the relevant provisions of law.
  The Company is hereby fully authorized to deposit the said tax amount with the 
  Federal Board of Revenue (FBR), Government of Pakistan, in relation to the
   aforementioned plot. I further declare that I shall not, at any stage, request, 
   demand, or claim the challan, receipt, or any documentary proof of such tax payment 
   from the Company, nor shall I ever raise any objection, dispute, or claim in this regard.<br/>
6.	That I affirm that upon execution of this affidavit, I shall have no further
 right, title, claim or interest,  in the above-mentioned plot.<br/> 
7.	That I irrevocably undertake that, my legal heirs, successors, administrators, 
and/or representative shall never claim any right, title, or interest in the said 
plot subsequent to this transfer.<br/>
Deponent:<br/><br/>
<b>{buyerlist.FirstName}</b> <br/>                                                              
CNIC: {buyerlist.CNIC}<br/>
Dated: {datetime}                                          
    </p>

    <div className='d-flex align-items-center justify-content-between'>
        <span>Thumb</span>
         <span>Signature</span>
    </div>
</div>
  
      </div>
    </div>

  );
};

export default SellerAffidavit;