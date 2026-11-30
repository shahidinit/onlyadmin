
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext'
import axiosInstance from '../../api/axiosInstance';
import clientimage from '/client.webp';
import Pagination from '@mui/material/Pagination';
import { useNavigate } from 'react-router';



function BillingList() {

  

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
        const [recordsperpage , setrecordsperpage] = useState(5);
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

      if (!context.loginstatus) {

        navigation("/")
      }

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
         className='form-control mt-2' placeholder='Search Client/Registration Number'
         style={{width: "400px"}} />
         <div className='d-flex align-items-center gap-3'>
          <span>Sort By:</span>
          <select name="" id="" value={selectdata} onChange={handleSelectData} className='form-select-sm'>
          <option  value="Name">Name</option>
          <option  value="RegNo">Registration Number</option>
          <option  value="Total_Amount">Total Amount</option>
          
         </select>
         </div>

    </div>
    <div className='d-flex gap-3'>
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
    </div>
        <div>
           {/* <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}> */}
 <table className='table table-bordered table-responsive table-striped table-dark'>
         <thead>
    <tr>
      <th><input type="checkbox" /></th>
      <th>Sr#</th>
      <th>Client Info</th>
      <th>Dues</th>
      <th>Other</th>
      <th>Actions</th>
    </tr>
  </thead>
                <tbody>
 {
  records.length!==0 && records?.map((data , index) => (
     <tr>
      <td><input type="checkbox" /></td>
   <td>{data.ledger_id}</td>
<td>
  <div className='d-flex gap-3'>
    <img src={clientimage} 
    style={{width: "80px" , height: "100px" , objectFit: "contain",
    border: "1px solid #fff", borderRadius: "10px", padding: "5px"}} alt="" />
    <div className='d-flex flex-column'>
      <span>{data.RegNo}</span>
       <h6>{data.Name} </h6>
       <span>{data.Plot_Size}</span>
    </div>

  </div>
  </td>
<td>
  <div className='d-flex flex-column'>
    <div className='d-flex align-items-center gap-3'><span>Arear Amount:</span><span style={{color: "red" , fontWeight: "bold"}}>{data.arear_Amount}</span></div>
     <div className='d-flex align-items-center gap-3'><span>Due Amount:</span><span style={{color: "#fff" , fontWeight: "bold"}}>{data.Due_Amount}</span></div>
      <div className='d-flex align-items-center gap-3'><span>Total Amount:</span><span style={{color: "#0B5ED7" , fontWeight: "bold"}}>{data.Total_Amount}</span></div>
       <div className='d-flex align-items-center gap-3'><span>Rec Amount:</span><span style={{color: "#fff" , fontWeight: "bold"}}>{data.Rec_Amount}</span></div>
       <div className='d-flex align-items-center gap-3'><span>Balance:</span><span style={{color: "#fff" , fontWeight: "bold"}}>{data.Bal_Amount}</span></div>
  </div>
</td>
<td>
  <div className='d-flex flex-column'>
    <span>Bank:{data.bank_name}</span>
     <span>Deposit#:{data.misc4}</span>
      <span>Remarks:{data.Remarks}</span>
      <span>Received By:  <span style={{textTransform: "capitalize", fontWeight: "bold" ,color: "red"}}>{data.Rec_By}</span></span>
  </div>
</td>

    <td>{
      context.userid === "1" ? <button onClick={() => handleUpdate(data.ledger_id,data.Name, data.RegNo, data.Month,data.Rec_Date,data.Charges,data.other_charges
      ,data.Total_Amount,data.arear_Amount,data.Rec_Amount,data.Remarks,data.Bal_Amount,data.totalcharges,data.Surcharge,data.id
    )}
     className='btn btn-primary'>UPDATE</button> : <button className='btn btn-primary'>Update</button>
      }</td>
  </tr>
  ))
 }
</tbody>
      </table>
        </div>
        <div>
          <Pagination count={pages} page={pagenumber} onChange={handleChange} color="secondary" />
        </div>

    </div>
        </>
  )
}

export default BillingList