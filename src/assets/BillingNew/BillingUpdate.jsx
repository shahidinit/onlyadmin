import React, { useContext, useEffect, useState } from 'react';
import { MyContext } from '../../MyContext';
import axiosInstance from '../../api/axiosInstance';
import { useNavigate } from 'react-router';

function BillingUpdate() {

           const context = useContext(MyContext)
           const navigation = useNavigate();

        const [days , setdays] = useState(true)
        const [balancenew , setbalancenew] = useState();
        const [recamount , setrecamount]  = useState();
        const [charges , setcharges] = useState(parseInt(localStorage.getItem("totalcharges")))
        const [recdate , setrecdate] = useState('2026-06-16');
        const [totaldays , settotaldays] = useState();
        const [month, setmonth] = useState(localStorage.getItem("Month"));
        const [surcharge , setsurcharge] = useState(Number(localStorage.getItem("Surcharge")));
        const [totalamount , settotalamount] = useState(Number(localStorage.getItem("Total_Amount")))
        const [arearamount , setarearamount] = useState(parseInt(localStorage.getItem("arear_Amount")))
        const [regno , setregno] = useState(localStorage.getItem("RegNo"));
        const [remarks , setremarks] = useState(localStorage.getItem("Remarks"));
        const [receivedby , setreceivedby] = useState(localStorage.getItem('username'));
        const [depositno , setdepositno] = useState();
        const [bankname , setbankname] = useState();
        const [paymenttype , setpaymenttype] = useState('Cash');
        const [chequeno , setchequeno] = useState();
        const [updatedsurcharge , setupdatedsurcharge] = useState();
        const [othercharges , setothercharges] = useState(parseInt(localStorage.getItem('other_charges')))


        

        const handleRecDate = (e) => {

            const value = e.target.value;

            setrecdate(value);
            

            // const monthobj = new Date(month);
            // const recdateobj = new Date(recdate);

            // const difftime =  recdateobj - monthobj;
            // const diffdays = Math.floor(difftime / (1000*60*60*24))


            // settotaldays(diffdays);
        }

//         const handleGetTotalDays = () => {

//             if (totaldays>15) {

//                 setdays(false)
//             } else if (totaldays<15) {

//                 setdays(true)
//             }
//     //  if (totaldays>15) {

//     //         setcharges(charges+surcharge);
//     //         settotalamount(charges+surcharge+arearamount);
//     //        } else if (totaldays<15) {

//     //         setcharges(charges);
//     //         settotalamount(charges+arearamount);
//     //        }

// }

// useEffect(() => {

//     handleGetTotalDays();

// },[days])


        const handledays = () => {

   if(recdate!==undefined) {
     const monthobj = new Date(month);
    const recdateobj = new Date(recdate);
    const difftime = recdateobj - monthobj;
    const diffdays = difftime/(1000*60*60*24);
    settotaldays(Math.floor(diffdays));

   }


   
}

   const handleChangeBalance = (e) => {

    const value = e.target.value;

   setsurcharge(value+recamount)
   }
  const handleGetTotalDays = () => {

          
     if (totaldays>15) {

            setcharges(charges+surcharge);
            settotalamount(charges+surcharge+arearamount);
            settotaldays('')
           }
           
           if (totaldays<15) {

            setcharges(charges);
            settotalamount(charges+arearamount);
            settotaldays('')
           }

}

useEffect(() => {


    handledays();
   

},[recdate])


        const handleRecAmount = (e) => {

            const value = e.target.value;

            setrecamount(value);
            setbalancenew(totalamount - value);
            
        }

        const handleDateClick = () => {

            setcharges(parseInt(localStorage.getItem("totalcharges")));
            setrecamount('');
        }



    const handleSubmit = async (e) => {

        e.preventDefault();

        // if (recdate === undefined) {

        //     alert('Date is empty');
        //     return;
            
        // }

        context.setactiveloader(true);

       
        if (recamount<charges && arearamount >= 0) {

             alert('Must Recieve Complete Charges');
             context.setactiveloader(false);
            return;
        } else if (recamount>charges || balancenew === 0 || balancenew > 0 || balancenew < 0) {

            try {


 const res = await axiosInstance.put(`/api/admin/billing/billing-update/${localStorage.getItem('ledger_id')}` ,
  {recdate , recamount , balancenew ,receivedby,depositno,paymenttype,bankname,chequeno, month,surcharge,othercharges,charges});

 if (res.data.success) {

    alert(res.data.msg);
    navigation('/billinglist')
 }
                
            } catch (error) {

           console.log(error);
                
            } finally {

                context.setactiveloader(false)
            }

        }

        
    }



 

  return (
    <>
   
   <div className="container mt-4">
  <form onSubmit={handleSubmit}>

    <div className="row">
      <input type="text" value={surcharge} className='d-none' />
      <div className="col-md-6 mb-3">
        <label className="form-label">Name</label>
        <input type="text" value={totaldays}  className="form-control d-none" />
        <input type="text" value={localStorage.getItem("Name")}  className="form-control" />
      </div>

      <div className="col-md-6 mb-3">
        <label className="form-label">Reg No</label>
        <input type="text" value={regno}  className="form-control" />
      </div>
{/* 
      <div className="col-md-4 mb-3">
        <label className="form-label">Month</label>
        <input type="text"  className="form-control" />
      </div> */}
    </div>

    <div className="row">
      <div className="col-md-6 mb-3">
        <label className="form-label">Received Date</label>
        <input type="date"
        onBlur={handleGetTotalDays} 
        onClick={handleDateClick}
        required
         value={recdate} onChange={handleRecDate}  className="form-control" />
      </div>

      <div className="col-md-6 mb-3">
        <label className="form-label">Charges</label>
        <input type="number" value={charges}   className="form-control" />
      </div>

      {/* <div className="col-md-4 mb-3">
        <label className="form-label">Other Charges</label>
        <input type="number"  className="form-control" />
      </div> */}
    </div>

    <div className="row">
      <div className="col-md-4 mb-3">
        <label className="form-label">Total Amount</label>
        <input type="number" value={totalamount}  className="form-control" />
      </div>

      <div className="col-md-4 mb-3">
        <label className="form-label">Arear Amount</label>
        <input type="number" value={arearamount}  className="form-control" />
      </div>

      <div className="col-md-4 mb-3">
        <label className="form-label">Received Amount</label>
        <input type="number" 
        //onFocus={handleGetTotalDays}
        // onBlur={handleRecBlur}
        //onBlur={() => {settotaldays(null)}}
         name="Rec_Amount" required value={recamount} onChange={handleRecAmount}  className="form-control" />
      </div>
    </div>

      <div className="row">       
        <div className="col-md-3 mb-3">
        <label className="form-label">Deposit No</label>
        <input type="text"  value={depositno} required onChange={(e) => setdepositno(e.target.value)} className="form-control" />
      </div>
      <div className="col-md-3 mb-3">
        <label className="form-label">Bank Name</label>
        <input type="text" value={bankname} onChange={(e) => setbankname(e.target.value)}  className="form-control" />
      </div>
      <div className="col-md-3 mb-3">
        <label className="form-label">Select Payment Type</label>
          <select
            value={paymenttype}
            onChange={(e) => setpaymenttype(e.target.value)}
            className="form-select"
          >
            
            <option value="Cash">Cash</option>
            <option value="Cheque">Cheque</option>
            <option value="Online">Online</option>
          </select>
        </div>

       <div className="col-md-3 mb-3">
        <label className="form-label">Cheque No</label>
        <input type="text" value={chequeno} onChange={(e) => setchequeno(e.target.value)}  className="form-control" />
      </div>
    </div>

     <div className="row">       
        <div className="col-md-6 mb-3">
        <label className="form-label">Balance</label>
        <input type="text"  value={balancenew}  className="form-control" />
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Remarks</label>
        <input type="textarea"  className="form-control" />
      </div>
    </div>

    <button type="submit" className="btn btn-primary w-100 mt-3">Update</button>

  </form>
</div>
    </>
  )
}

export default BillingUpdate