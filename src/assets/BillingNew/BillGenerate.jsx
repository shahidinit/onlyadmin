import React, { useContext, useEffect, useState } from 'react'
import axiosInstance from '../../api/axiosInstance';
import { MyContext } from '../../MyContext';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { height } from '@mui/system';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  height: 500,
  p: 4,
};

function BillGenerate() {

    const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [active , setactive] = useState(false);
  const [chargesinput , setchargesinput] = useState(5000);
  const [ledgerid , setledgerid] = useState();

  const handleSearch = (e) => {

    const value = e.target.value;

    setsearch(value);
    
  }

  const handleActive = () => {

    setactive(true)
  }

  const handleSelect = (RegNo , ledger_id) => {

    setsearch(RegNo);
    setactive(false);
    setledgerid(ledger_id);
  }


    const [listdata , setlistdata] = useState([]);
    const [specialcharges , setspecialcharges] = useState([]);

    const GetSpecialCharges = async () => {

        context.setactiveloader(true)

        try {

            const res = await axiosInstance.get('/api/admin/billing/getspecialcharges');

            if (res.data.success) {

                setspecialcharges(res.data.Data);
            }
            
        } catch (error) {

            if (error.response) {

                alert(error.response.data.msg)
            } else {

                alert('Server is not Responding')
            }
            
        } finally {

            context.setactiveloader(false)
        }
    }
  
        const [search , setsearch] = useState('');
        const [selectdata , setselectdata] = useState("Name");
        const [arearamount , setarearamount] = useState();
        const [dueamount , setdueamount] = useState();
        const [recamount , setrecamount] = useState();
        const [balance , setbalance] = useState();
        const [billdate , setbilldate] = useState();
        const [othercharges , setothercharges] = useState(60)
        console.log("billdate" , billdate);
        const context = useContext(MyContext)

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

    const handleBillGenerate = async () =>  {

  context.setactiveloader(true)

  try {

    if (billdate===undefined) {

        alert('Please Select Date');
        return;
    }

    const res = await Promise.all((listdata.map((data) => {

        const newbalance = Number(data.Bal_Amount);

      return axiosInstance.post('api/admin/billing/bill-generate' , {
        Month: billdate,
        RegNo: data.RegNo,
        Name: data.Name,
        Adress: data.Address,
        Contact: data.ContactNo,
        Charges: data.Charges,
        other_charges: data.other_charges,
        arear_Amount:
        newbalance === 0 ? 0.00 : newbalance < 0 ? data.Bal_Amount :
        newbalance > 0 ? 
        Number(data.Bal_Amount)+Number(data.Surcharge)+Number(data.other_charges) :
        Number(data.Bal_Amount)+Number(data.Surcharge)+Number(data.other_charges),
        
        Plot_Size: data.Plot_Size,
        Due_Amount: data.Due_Amount,
        Total_Amount: Number(data.Bal_Amount) + Number(data.Surcharge) + Number(data.Due_Amount) + Number(data.other_charges)+
        Number(data.Special_Charges),
        ledger_id: data.ledger_id,
        Bal_Amount:Number(data.Bal_Amount) + Number(data.Surcharge) + Number(data.Due_Amount) + Number(data.other_charges)+
        Number(data.Special_Charges),
        Surcharge: (Number(data.Charges) + Number(data.other_charges)) * 10 / 100,
        misc1: data.misc1,
        Plot_id: 3,
        onlybalance: Number(data.Bal_Amount),
        onlysurcharge: Number(data.Surcharge),
        Special_Charges: data.Special_Charges,
        zerobalance: 0.00

      
        


        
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

console.log("listdata" , listdata);



useEffect(() => {

        GetData();
        GetSpecialCharges();
        context.setheaderpage(true);

    },[]);

     const handleDelete = async (deleteid) => {

    context.setactiveloader(true);

    try {

        const res = await axiosInstance.put('/api/admin/billing/deletespecialcharges', {deleteid});

        if (res.data.success) {

            GetSpecialCharges();
            alert(res.data.msg);
                    

        }
        
    } catch (error) {

        console.log(error);
        
    } finally {

        context.setactiveloader(false);
    }
}

    const handleUpdate = async () => {

    context.setactiveloader(true);

    try {

        const res = await axiosInstance.put('/api/admin/billing/updatedspecialcharges', {chargesinput , ledgerid });

        if (res.data.success) {

            alert(res.data.msg);
                    GetData();

        }
        
    } catch (error) {

        console.log(error);
        
    } finally {

        setOpen(false);
        context.setactiveloader(false);
    }
}

  return (
    <>
    <div className='container-fluid d-flex flex-column gap-3 mt-4'>
        <div className='row'>
        <div className='col-sm-6 col-md-6 col-lg-6 gap-2 d-flex flex-column'>
            <label htmlFor="">Billing Month</label>
    <input type="date" className='form-control' value={billdate} onChange={(e) => setbilldate(e.target.value)} />
        </div>
        <div className='col-sm-6 col-md-6 col-lg-6 gap-2 d-flex flex-column'>
            <label htmlFor="">Other Charges</label>
    <input type="number" className='form-control' value={othercharges} onChange={(e) => setothercharges(e.target.value)} />
        </div>
        
    </div>
 <div className='row'>
        <div className='col-sm-12 col-md-12 col-lg-12'>
            <button onClick={handleOpen} className='btn btn-success w-100 mb-4'>ADD NEW</button>
<table className='table table-bordered table-dark table-responsive table-striped'>
    <thead>
    <tr>
        <th>Sr#</th>
        <th>Registation Number</th>
        <th>Name</th>
        <th>Water Connection Charges</th>
        <th>Action</th>
    </tr>
    </thead>
    <tbody>
    {
        specialcharges.length !== 0 && specialcharges.map((data , index) => (
            <tr>
        <td>{index+1}</td>                
        <td>{data.RegNo}</td>
        <td>{data.Name}</td>
        <td>{data.Special_Charges}</td>
        <td>
            <div className='d-flex gap-2'>
                <button onClick={() => handleDelete(data.ledger_id)} className='btn btn-danger'>Delete</button>
            </div>
        </td>
    </tr>
        ))
    }
    </tbody>
</table>
        </div>
        
    </div>
   
    <div className='row'>
        <div className='col-sm-12 col-md-12 col-lg-12'>
<button className='btn btn-primary w-100' onClick={handleBillGenerate}>Bill Generate</button>
        </div>
        
    </div>
    </div>

     <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
             <div className='row'>
        <div className='col-sm-12 col-md-12 col-lg-12'>
            <div>
                <div className='d-flex flex-column gap-2'>
                    <label htmlFor="">Registration Number</label>
                    <input type="text" onClick={handleActive} className='form-control' value={search} onChange={handleSearch} />
                </div>
                 <div className='d-flex flex-column gap-2'>
                    <label htmlFor="">Special Charges</label>
                    <input type="number"  className='form-control' value={chargesinput} onChange={(e) => setchargesinput(e.target.value)} />
                </div>
                <div>
                    <button onClick={handleUpdate} className='btn btn-primary w-100 mt-3'>ADD</button>
                </div>
                <div className={`reglist ${active ? 'active' : ''}`}>
                <ul>
                    {listdata.length !== 0 && listdata.filter((data) => {
                        if (search === '') {

                            return data.RegNo;
                        } else {

                            return  (data.RegNo.toLowerCase().includes(search))
                        }
                    }).map((data) => (
                       <Button onClick={() => handleSelect(data.RegNo,data.ledger_id)}> <li style={{cursor: "pointer" , listStyle: "none"}}
                         >{data.RegNo}</li></Button>
                    ))}
                </ul>
            </div>
            </div>
            
        </div>        
    </div>
          
        </Box>
      </Modal>
    </div>
    </>
    
  )
}

export default BillGenerate