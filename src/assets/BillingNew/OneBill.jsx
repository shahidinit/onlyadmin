
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext'
import axiosInstance from '../../api/axiosInstance';
import clientimage from '/client.webp';
import Pagination from '@mui/material/Pagination';
import { useNavigate } from 'react-router';
import logo from '/logo.png';
import daysjs from 'dayjs';



function OneBillReport() {

  

    const context = useContext(MyContext)
    const [listdata , setlistdata] = useState([]);
    const [search , setsearch] = useState('');
    const [selectdata , setselectdata] = useState("Name");
    const [arearamount , setarearamount] = useState();
    const [dueamount , setdueamount] = useState();
    const [recamount , setrecamount] = useState();
    const [balance , setbalance] = useState();
    const navigation = useNavigate();

    const handleUpdate = (ledger_id,Name, RegNo, Month,Rec_Date,Charges,other_charges
      ,Total_Amount,arear_Amount,Rec_Amount,Remarks,Bal_Amount,totalcharges,Surcharge,id) => {

       localStorage.setItem("ledger_id", ledger_id);
  localStorage.setItem("Name", Name);
  localStorage.setItem("RegNo", RegNo);
  localStorage.setItem("Month", Month);
  localStorage.setItem("Rec_Date", Rec_Date);
  localStorage.setItem("Charges", Charges);
  localStorage.setItem("other_charges", other_charges);
  localStorage.setItem("Total_Amount", Total_Amount);
  localStorage.setItem("arear_Amount", arear_Amount);
  localStorage.setItem("Rec_Amount", Rec_Amount);
    localStorage.setItem("Remarks", Remarks);
    localStorage.setItem("Balance", Bal_Amount);
    localStorage.setItem("totalcharges" , totalcharges);
    localStorage.setItem("Surcharge" , Surcharge);
    localStorage.setItem("id" , id);


      navigation('/billingupdate')
    }



    const handleSelectData = (e) => {

      const value = e.target.value

      setselectdata(value);
    }

    const handleSortData = () => {     

        const sorteddata = [...listdata].sort((a , b) => (

           a[selectdata].toLowerCase() > b[selectdata].toLowerCase() ? 1 : -1
        ))

        setlistdata(sorteddata);
    }

    console.log("listdata" , listdata);

    const filtersearch = listdata.filter((data) => {
      
      if (search === '') {

        return data;
      } else {

        return (data.Name.toLowerCase().includes(search) || data.RegNo.toLowerCase().includes(search))
        
      }

    })

    const [pagenumber , setpagenumber] = useState(1);
        const [recordsperpage , setrecordsperpage] = useState(1);
        const lastindex = pagenumber * recordsperpage;
        const firstindex = lastindex - recordsperpage;
        const records = filtersearch.slice(firstindex , lastindex);
        const pages = Math.ceil(filtersearch.length / recordsperpage);
        const number = [...Array(pages).keys()].slice(1);



    const GetData = async () => {

    context.setactiveloader(true);

    

    try {

        const res = await axiosInstance.get('/api/admin/billing/billing-list');

        if (res.data.success) {

            setlistdata(res.data.Data);

             const getarearamount = res.data.Data.reduce((accu , item) => {

              return accu + parseInt(item.arear_Amount);

            },0);

            setarearamount(getarearamount)

             const getdueamount = res.data.Data.reduce((accu , item) => {

              return accu + parseInt(item.Due_Amount);

            },0);

            setdueamount(getdueamount)

             const getrecamount = res.data.Data.reduce((accu , item) => {

              return accu + Number(item.Rec_Amount);

            },0);

            setrecamount(getrecamount);


              const getbalance = res.data.Data.reduce((accu , item) => {

              return accu + parseInt(item.Bal_Amount);

            },0);

            setbalance(getbalance)



            }
        
    } catch (error) {

        alert(error.response.data.msg)
     
       console.log(error)
      
        
    } finally {

        context.setactiveloader(false);
      
        
    }


    }


     const handleChange = (event, value) => {
    setpagenumber(value);
  };



    useEffect(() => {

        GetData();
        context.setheaderpage(true);

    },[]);
useEffect(() => {

  handleSortData();

},[selectdata])

const handleBillGenerate = async () =>  {

  context.setactiveloader(true)

  try {

    const res = await Promise.all((listdata.map((data) => {

      return axiosInstance.post('api/admin/billing/bill-generate' , {
        Month: '2026-05-01',
        Rec_Date: data.Rec_Date,
        RegNo: data.RegNo,
        Name: data.Name,
        Adress: data.Adress,
        Contact: data.Contact,
        Charges: data.Charges,
        other_charges: data.other_charges,
        Plot_Size: data.Plot_Size,

        arear_Amount: Number(data.Bal_Amount) + Number(data.Surcharge),
        Due_Amount: data.Due_Amount,
        Total_Amount: Number(data.Bal_Amount) + Number(data.Surcharge)  + Number(data.Due_Amount),
        ledger_id: data.ledger_id,
        Bal_Amount:Number(data.Bal_Amount) + Number(data.Surcharge)  + Number(data.Due_Amount),
        Surcharge: (Number(data.Charges) + Number(data.other_charges)) * 10 / 100,
        misc1: data.misc1,
        Plot_id: 3,
        onlybalance: Number(data.Bal_Amount),
        onlysurcharge: Number(data.Surcharge),
        Special_Charges: data.Special_Charges

      
        


        
      });

      
    })));

    alert('all data posted')
    
  } catch (error) {
     if (error.response) {
      alert(error.response.data.msg);
    } else {
      alert('Something went wrong');
    }
  } finally {
    context.setactiveloader(false);
  
  }

}

 
console.log(selectdata);

  return (
    <>
    <div className='d-flex flex-column gap-3'>
      <button className='d-none' onClick={handleBillGenerate}>Bill Generate</button>
      <div className='d-flex align-items-center justify-content-between'>
      
      <input type="text" value={search} onChange={(e) => setsearch(e.target.value)}
         className='form-control mt-2 no-print' placeholder='Search Client/Registration Number'
         style={{width: "400px"}} />
         <div className='d-flex align-items-center gap-3'>
          <span className='no-print'>Sort By:</span>
          <select name="" id="" value={selectdata} onChange={handleSelectData} className='form-select-sm no-print'>
          <option  value="Name">Name</option>
          <option  value="RegNo">Registration Number</option>
          <option  value="Total_Amount">Total Amount</option>
          
         </select>
         </div>

    </div>
    {/* <div className='d-flex gap-3'>
      <div>
        <span>Total Clients: </span>
        <span><b>{listdata.length}</b></span>
      </div>
      <div>
        <span>Total Arear Amount: </span>
        <span><b>{arearamount}</b></span>
      </div>
      <div>
        <span>Total Charges: </span>
        <span><b>{dueamount}</b></span>
      </div>
      <div>
        <span>Total Recieve Amount: </span>
        <span><b>{recamount}</b></span>
      </div>
      <div>
        <span>Balance: </span>
        <span><b>{balance}</b></span>
      </div>
    </div> */}
        <div>
           {/* <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}> */}
 {records.length !== 0 && records.map((data , index) => (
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
 <p>Solar Plates & Panel Room Cleaning</p>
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
 <p>Solar Plates & Panel Room Cleaning</p>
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
 <p>Solar Plates & Panel Room Cleaning</p>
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
        <div className='no-print'>
          <Pagination count={pages} page={pagenumber} onChange={handleChange} color="secondary" />
        </div>

    </div>
        </>
  )
}

export default OneBillReport