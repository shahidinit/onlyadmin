import React, {  useContext,useRef, useEffect, useState  } from 'react'
import { MyContext } from '../../MyContext';
import axiosInstance from '../../api/axiosInstance';
import logo from '/logo.png';
import daysjs from 'dayjs';


import { useReactToPrint } from "react-to-print";
function BillReport() {

  const printRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: "Billing_Report",
  });

   const context = useContext(MyContext);
    const [listdata , setlistdata] = useState([]);

     const GetData = async () => {

    context.setactiveloader(true);

    

    try {

        const res = await axiosInstance.get('/api/admin/billing/billing-list');

        if (res.data.success) {

            setlistdata(res.data.Data);           

            }
        
    } catch (error) {

        alert(error.response.data.msg)
     
       console.log(error)
      
        
    } finally {

        context.setactiveloader(false);
      
        
    }


    }

     useEffect(() => {

        GetData();
        context.setheaderpage(false);

    },[]);


  return (
    <>
    <button
        className="btn btn-primary mb-3"
        onClick={handlePrint}
      >
        Download PDF
      </button>
    <div ref={printRef}>
        
      {listdata.map((data ,index) => (
        <div className='reportmainpage d-flex'>
<div className='accoutscopy'>
<div className='d-flex align-items-center gap-5'>
  <div>
  <img src={logo} alt="" style={{width: "50px" , height: "50px"}} />
</div>
  <div className='heading d-flex flex-column align-items-center justify-content-center'>
<h6>EMS</h6>
<h6>Subsidised-Provisional</h6>
<h6>(Accounts Copy)</h6>
</div>

</div>
<div className='bigbox'>
<div className='box1'>
<div className='d-flex align-items-center justify-content-between'>
  <h6>Billing Month: <span>{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
  <h6>Deposit Slip#: <span>{index+1}</span></h6>
  
</div>

<div className='d-flex align-items-center justify-content-between'>
  <h6>Issue Date: <span>{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
  <h6>Due Date: <span>17-{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
</div>

</div>
<div className='box2'>
  <h6>{data.Name}</h6>
  <p>{data.Address}</p>
  <h6>Contact#: <span>{data.ContactNo}</span></h6>
</div>
<div className='box3'>
  <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot#/Block</h6>
    <span>{data.RegNo}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot Type</h6>
    <h6>Residential_Plots</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot Size</h6>
    <span>{data.Plot_Size}</span>
  </div>
</div>
<div className='box4'>
 <h6>General Maintenance Charges</h6>
</div>
<div className='box5'>
  <div className='d-flex align-items-center justify-content-between'>
    <span>Monthly Maintenance Bill:</span>
    <span>{Math.trunc(data.Charges).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
     <span>Arears (Rs):</span>
    <span>{Math.trunc(data.arear_Amount).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Total</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)).toLocaleString()}</h6>
  </div>
  <div className='d-flex align-items-center justify-content-between'>
    <span>Other Charges:</span>
    <span>{Math.trunc(Number(data.other_charges)+Number(data.Special_Charges)).toLocaleString()}</span>
  </div>
    <div className='d-flex align-items-center justify-content-between'>
    <h6>Grand Total</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)).toLocaleString()}</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>PAYABLE WITHIN DUE DATE(RS)</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)).toLocaleString()}</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <span>Late Fee(10%)(Rs):</span>
    <span>{Math.trunc(data.Surcharge).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>PAYABLE AFTER DUE DATE(RS)</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)+Number(data.Surcharge)).toLocaleString()}</h6>
  </div>
</div>
<div className='box6'>
 <h6>Details of other Charges</h6>
</div>
<div className='box7'>
 <p>Solar Plates & Panel Room Cleaning : 60 Rs<br/>
 HT Panel Heater Installation :  210 Rs
 </p>
</div>
<div className='box8'>
 
 <p>
   1.	Bill to be deposited on/before Due Date.<br/>
2.	Late payment Fee 10% of the current maintenance bill shall be applied after due date.<br/>
3.	Partial payment of monthly maintenance bill shall not be accepted.<br/>
4.	In case of non-payment of maintenance bills for consecutive two months company have the right to disconnect utility services after 16th of third month without further notice.<br/>
5.	Rconnection/Activation fees will be charged in addition to any overdue payments. Reconnection fee(Water Supply) is Rs. 5000/-<br/>
6.	EMS reserves the rights to revise and enhance maintenance charges at any point of time.<br/>
7.	This is subsidized bill, EMS reserves the rights to make adjustment or withdraw subsidized amount without notice and without assigning any reason.<br/>
8.	If you have any inquiries regarding this invoice, please contact CSD office within due date of this bill.<br/>

 </p>
 
</div>
</div>
</div>
<div className='accoutscopy'>
<div className='d-flex align-items-center gap-5'>
  <div>
  <img src={logo} alt="" style={{width: "50px" , height: "50px"}} />
</div>
  <div className='heading d-flex flex-column align-items-center justify-content-center'>
<h6>EMS</h6>
<h6>Subsidised-Provisional</h6>
<h6>(CSD Copy)</h6>
</div>

</div>
<div className='bigbox'>
<div className='box1'>
<div className='d-flex align-items-center justify-content-between'>
  <h6>Billing Month: <span>{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
  <h6>Deposit Slip#: <span>{index+1}</span></h6>
  
</div>

<div className='d-flex align-items-center justify-content-between'>
  <h6>Issue Date: <span>{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
  <h6>Due Date: <span>17-{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
</div>

</div>
<div className='box2'>
  <h6>{data.Name}</h6>
  <p>{data.Address}</p>
  <h6>Contact#: <span>{data.ContactNo}</span></h6>
</div>
<div className='box3'>
  <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot#/Block</h6>
    <span>{data.RegNo}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot Type</h6>
    <h6>Residential_Plots</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot Size</h6>
    <span>{data.Plot_Size}</span>
  </div>
</div>
<div className='box4'>
 <h6>General Maintenance Charges</h6>
</div>
<div className='box5'>
  <div className='d-flex align-items-center justify-content-between'>
    <span>Monthly Maintenance Bill:</span>
    <span>{Math.trunc(data.Charges).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
     <span>Arears (Rs):</span>
    <span>{Math.trunc(data.arear_Amount).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Total</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)).toLocaleString()}</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <span>Other Charges:</span>
    <span>{Math.trunc(Number(data.other_charges)+Number(data.Special_Charges)).toLocaleString()}</span>
  </div>
    <div className='d-flex align-items-center justify-content-between'>
    <h6>Grand Total</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)).toLocaleString()}</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>PAYABLE WITHIN DUE DATE(RS)</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)).toLocaleString()}</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <span>Late Fee(10%)(Rs):</span>
    <span>{Math.trunc(data.Surcharge).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>PAYABLE AFTER DUE DATE(RS)</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)+Number(data.Surcharge)).toLocaleString()}</h6>
  </div>
</div>
<div className='box6'>
 <h6>Details of other Charges</h6>
</div>
<div className='box7'>
 <p>Solar Plates & Panel Room Cleaning : 60 Rs<br/>
 HT Panel Heater Installation :  210 Rs
 </p>
</div>
<div className='box8'>
 
 <p>
   1.	Bill to be deposited on/before Due Date.<br/>
2.	Late payment Fee 10% of the current maintenance bill shall be applied after due date.<br/>
3.	Partial payment of monthly maintenance bill shall not be accepted.<br/>
4.	In case of non-payment of maintenance bills for consecutive two months company have the right to disconnect utility services after 16th of third month without further notice.<br/>
5.	Rconnection/Activation fees will be charged in addition to any overdue payments. Reconnection fee(Water Supply) is Rs. 5000/-<br/>
6.	EMS reserves the rights to revise and enhance maintenance charges at any point of time.<br/>
7.	This is subsidized bill, EMS reserves the rights to make adjustment or withdraw subsidized amount without notice and without assigning any reason.<br/>
8.	If you have any inquiries regarding this invoice, please contact CSD office within due date of this bill.<br/>

 </p>
 
</div>
</div>
</div>
<div className='accoutscopy'>
<div className='d-flex align-items-center gap-5'>
  <div>
  <img src={logo} alt="" style={{width: "50px" , height: "50px"}} />
</div>
  <div className='heading d-flex flex-column align-items-center justify-content-center'>
<h6>EMS</h6>
<h6>Subsidised-Provisional</h6>
<h6>(Customer Copy)</h6>
</div>

</div>
<div className='bigbox'>
<div className='box1'>
<div className='d-flex align-items-center justify-content-between'>
  <h6>Billing Month: <span>{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
  <h6>Deposit Slip#: <span>{index+1}</span></h6>
  
</div>

<div className='d-flex align-items-center justify-content-between'>
  <h6>Issue Date: <span>{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
  <h6>Due Date: <span>17-{daysjs(data.Month).format('MMM-YY')}</span></h6>
  
</div>

</div>
<div className='box2'>
  <h6>{data.Name}</h6>
  <p>{data.Address}</p>
  <h6>Contact#: <span>{data.ContactNo}</span></h6>
</div>
<div className='box3'>
  <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot#/Block</h6>
    <span>{data.RegNo}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot Type</h6>
    <h6>Residential_Plots</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Plot Size</h6>
    <span>{data.Plot_Size}</span>
  </div>
</div>
<div className='box4'>
 <h6>General Maintenance Charges</h6>
</div>
<div className='box5'>
  <div className='d-flex align-items-center justify-content-between'>
    <span>Monthly Maintenance Bill:</span>
    <span>{Math.trunc(data.Charges).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
     <span>Arears (Rs):</span>
    <span>{Math.trunc(data.arear_Amount).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>Total</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)).toLocaleString()}</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <span>Other Charges:</span>
    <span>{Math.trunc(Number(data.other_charges)+Number(data.Special_Charges)).toLocaleString()}</span>
  </div>
    <div className='d-flex align-items-center justify-content-between'>
    <h6>Grand Total</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)).toLocaleString()}</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>PAYABLE WITHIN DUE DATE(RS)</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)).toLocaleString()}</h6>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <span>Late Fee(10%)(Rs):</span>
    <span>{Math.trunc(data.Surcharge).toLocaleString()}</span>
  </div>
   <div className='d-flex align-items-center justify-content-between'>
    <h6>PAYABLE AFTER DUE DATE(RS)</h6>
    <h6>{Math.trunc(Number(data.arear_Amount)+Number(data.Charges)+Number(data.Special_Charges)
    +Number(data.other_charges)+Number(data.Surcharge)).toLocaleString()}</h6>
  </div>
</div>
<div className='box6'>
 <h6>Details of other Charges</h6>
</div>
<div className='box7'>
 <p>Solar Plates & Panel Room Cleaning : 60 Rs<br/>
 HT Panel Heater Installation :  210 Rs
 </p>
</div>
<div className='box8'>
 
 <p>
   1.	Bill to be deposited on/before Due Date.<br/>
2.	Late payment Fee 10% of the current maintenance bill shall be applied after due date.<br/>
3.	Partial payment of monthly maintenance bill shall not be accepted.<br/>
4.	In case of non-payment of maintenance bills for consecutive two months company have the right to disconnect utility services after 16th of third month without further notice.<br/>
5.	Rconnection/Activation fees will be charged in addition to any overdue payments. Reconnection fee(Water Supply) is Rs. 5000/-<br/>
6.	EMS reserves the rights to revise and enhance maintenance charges at any point of time.<br/>
7.	This is subsidized bill, EMS reserves the rights to make adjustment or withdraw subsidized amount without notice and without assigning any reason.<br/>
8.	If you have any inquiries regarding this invoice, please contact CSD office within due date of this bill.<br/>

 </p>
 
</div>
</div>
</div>
 </div>
      ))}
    </div>
    </>
  )
}

export default BillReport