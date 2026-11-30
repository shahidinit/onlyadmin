// TransferForm.jsx
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext';
import dayjs from 'dayjs';
import axiosInstance from '../../api/axiosInstance';



const AffidavitBackSingle = () => {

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
    <div className="container-fluid affidavitformback">
    <div className='d-flex align-items-center justify-content-center'>
     <img src={buyerlist.imagedata} style={{width: "500px" , height: "400px" , objectFit: "contain" }} alt="" />
      </div>

        <div className='affibox'>
        <div className='box1 p-3'>
        <div>
       <span className='font2'>Transferee:</span>
     </div>       
    
     <div className='d-flex justify-content-between flex-column p-3 gap-4'>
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
        <div className='box2 p-3'>
             <div>
       <span className='font2'>Transferor:</span>
     </div>       
      <div className='d-flex justify-content-between flex-column p-3 gap-4'>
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
               <span className='font2'> </span>
               
            </td>
            <td>
             <span className='font2'> </span>
              
            </td>
          </tr>

           <tr>
            <td className='td2'>
                 <div className='mt-4'>
                <span className='font2'></span>
               </div>
            </td>
            <td className='td2'>
                  <div className='mt-4'>
               </div>
            </td>
          </tr>

          
        </tbody>
      </table>

     </div>
    </div>

  );
};

export default AffidavitBackSingle;