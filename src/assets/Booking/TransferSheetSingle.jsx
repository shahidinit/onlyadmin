// TransferForm.jsx
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext';
import axiosInstance from '../../api/axiosInstance';
import dayjs from 'dayjs';



const TransferSheetSingle = () => {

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
    
    <div>
      <div className='d-flex align-items-center justify-content-between'>
        <span></span>
       
        <span className='font2'>Date: {dayjs(datetime).format("DD MMMM YYYY")}</span>
      </div>

       <div className='d-flex align-items-center justify-content-center flex-column'>
        <span>ecommunity</span>
        <h3>Transfer Form</h3>
      </div>

      <div>
     <div>
       <span className='font2'>Transferor:</span>
     </div>       
      <div className='d-flex justify-content-between'>
       <div >
        <span className='font2'>Name: </span>
        <span>{buyerlist.FirstName} {buyerlist.SellerRelation} {buyerlist.FatherName}</span>
      </div>
       <div>
        <span className='font2'>CNIC #: </span>
        <span>{buyerlist.CNIC}</span>
      </div>
     </div>

      </div>

        <div className='mt-4'>
     <div>
       <span className='font2'>Transferee:</span>
     </div>       
    
     <div className='d-flex justify-content-between'>
       <div >
        <span className='font2'>Name: </span>
        <span>{buyerlist.bname}</span><span> {buyerlist.BuyerRelation}</span> <span>{buyerlist.bfatername}</span>
      </div>
       <div>
        <span className='font2'>CNIC #: </span>
        <span>{buyerlist.bcnic}</span>
      </div>
     </div>
      </div>

     <div className='tablecontainer'>
       <table className='table table-borderless'>
        <tbody>
          <tr>
            <td className='td2'>
               <span className='font2'>Plot No: </span>
            </td>
            <td>
             <span className='font2mleft'>{buyerlist.plotno}-{buyerlist.block},{buyerlist.size} Sq-ft</span>
            </td>
          </tr>
                    <tr>
            <td className='td2'>
               <span className='font2'>Total Price: </span>
            </td>
            <td>
             <span className='font2mleft'>Rs.{Math.trunc(buyerlist.PlotPrice).toLocaleString()}/-</span>
            </td>
          </tr>

           <tr>
            <td className='td2'>
               <span className='font2'>Total Recieved: </span>
            </td>
            <td>
             <span className='font2mleft'>Rs.{Math.trunc(buyerlist.PlotPriceRec).toLocaleString()}/-</span>
            </td>
          </tr>

           <tr>
            <td className='td2'>
               <span className='font2'>Balance Amount: </span>
            </td>
            <td>
             <span className='font2mleft'>{buyerlist.PlotPrice-buyerlist.PlotPriceRec}</span>
            </td>
          </tr>

            <tr>
            <td className='td2'>
               <span className='font2'> </span>
               
            </td>
            <td>
             <span className='font2'> </span>
              
            </td>
          </tr>

  <tr>
            <td className='td2'>
               <span className='font2'> </span>
               
            </td>
            <td>
             <span className='font2'> </span>
              
            </td>
          </tr>


           <tr>
            <td className='td2'>
               <span className='font2'>Transferor: </span>
            </td>
            <td>
             <span className='font2mleft'>Transferee</span>
            </td>
          </tr>

           <tr>
            <td className='td2'>
               <span className='font2'>Name: </span>
               <span>{buyerlist.FirstName}</span>
            </td>
            <td>
              <span className='font2'>Name: </span>
               <span>{buyerlist.bname}</span>
            </td>
          </tr>

           <tr>
            <td className='td2'>
               <span className='font2'> </span>
               
            </td>
            <td>
             <span className='font2'> </span>
              
            </td>
          </tr>


           <tr>
            <td className='td2'>
               <span className='font2'>Signature: </span>
               
            </td>
            <td>
             <span className='font2'>Signature: </span>
              
            </td>
          </tr>

           <tr>
            <td className='td2'>
               <span className='font2'> </span>
               
            </td>
            <td>
             <span className='font2'> </span>
              
            </td>
          </tr>

           <tr>
            <td className='td2'>
               <span className='font2'>Thumb Imp: </span>
               <div className='impbox mt-4'>

               </div>
               <div className='mt-4'>
                <span className='font2'>Witness</span>
               </div>
            </td>
            <td className='td2'>
               <span className='font2'>Thumb Imp: </span>
               <div className='impbox mt-4'>

               </div>
                  <div className='mt-4'>
                <span className='font2'>Witness</span>
               </div>
            </td>
          </tr>

          
        </tbody>
      </table>

     </div>
     
     <div className='note'>
      <span className='font2'>Note:</span>
     </div>

    </div>
  );
};

export default TransferSheetSingle;