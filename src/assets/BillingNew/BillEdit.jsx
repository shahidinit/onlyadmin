
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext';
import axiosInstance from '../../api/axiosInstance';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router';



function BillEdit() {
  const context = useContext(MyContext);
  const [listcharges , setlistcharges] = useState([]);
  const [lastdate , setlastdate] = useState();

 const GetLastDate = async () => {

    context.setactiveloader(true);

    try {

      const res = await axiosInstance.get('/api/admin/billing/lastdate');

      if (res.data.success) {

        setlastdate(res.data.Data[0].maxMonth);
      }
      
    } catch (error) {

      if (error.response) {

        alert(error.response.data.msg)
      } else {

        alert('Server is not responding');
      }
      
    }
  }


  const GetCharges = async () => {

    context.setactiveloader(true);

    try {

      const res = await axiosInstance.get('/api/admin/billing/billing-charges');

      if (res.data.success) {

        setlistcharges(res.data.Data);
      }
      
    } catch (error) {

      if (error.response) {

        alert(error.response.data.msg)
      } else {

        alert('Server is not responding');
      }
      
    }
  }

  console.log("listcharges" , listcharges);

  const [listdata , setlistdata] = useState([]);
          const [search , setsearch] = useState('');
          const [name , setname] = useState('');
          const [address , setaddress] = useState('');
          const [contact , setcontact] = useState('');
          const [block , setblock] = useState('');
          const [plotsize , setplotsize] = useState('');
          const [charges , setcharges] = useState('');
          const [othercharges , setothercharges] = useState('');
          const [arearamount , setarearamount] = useState();
          const [dueamount , setdueamount] = useState();
          const [totalamount , settotalamount] = useState();
          const [totalamount2 , settotalamount2] = useState();
          const [recamount , setrecamount] = useState();
          const [balamount , setbalamount] = useState();
          const [surcharge , setsurcharge] = useState();
          const [chargesid , setchargesid] = useState();
          const [specialcharges , setspecialcharges] = useState();
          const [billingdate , setbillingdate] = useState();
          const [remarks , setremarks] = useState('');
          const [userid , setuserid] = useState(localStorage.getItem('username'))
  

  const GetData = async () => {
  
      context.setactiveloader(true);
  
      
  
      try {
  
          const res = await axiosInstance.get('/api/admin/billing/listforedit');
  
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

      const handleChangeCharges = (e) => {

        const value = e.target.value;

        axiosInstance.get(`/api/admin/billing/billing-chargesbyid/${value}`).then((res) => {

          
          setcharges(res.data.Data[0].Charges);
          setothercharges(res.data.Data[0].OtherCharges);
          setdueamount(res.data.Data[0].Charges);
          setspecialcharges(res.data.Data[0].UnderConstructionCharges);
          settotalamount(res.data.Data[0].Charges);
          setplotsize(res.data.Data[0].PlotSize);
          console.log("res.data.Data" , res.data.Data);
        })


      }

      const [active , setactive] = useState(false);
      const [chargesinput , setchargesinput] = useState(5000);
        const [ledgerid , setledgerid] = useState();
      

      const handleActive = () => {

    setactive(true)
  }

  const handleSearch = (e) => {

    const value = e.target.value;

    setsearch(value);
    
  }

  const handleSelect = (RegNo , ledger_id,Name,Address,ContactNo,Block,PlotSize,Charges,OtherCharges,
    ArearAmount,DueAmount,TotalAmount,RecAmount,BalanceAmount,SurchargeAmount,SpecialCharges
  ) => {

    setsearch(RegNo);
    setactive(false);
    setledgerid(ledger_id);
    setname(Name);
    setaddress(Address);
    setcontact(ContactNo);
    setblock(Block);
    setplotsize(PlotSize);
    setcharges(Charges),
    setothercharges(OtherCharges),
    setarearamount(parseInt(ArearAmount)),
    setdueamount(parseInt(DueAmount)),
    settotalamount(parseInt(TotalAmount)),
    setrecamount(RecAmount),
    setbalamount(BalanceAmount),
    setsurcharge(SurchargeAmount),
    setspecialcharges(SpecialCharges),
    settotalamount2(parseInt(TotalAmount)),
    setremarks("Amount Waive off by "+ localStorage.getItem('username'))
    
  }

  

  const handleCharges = (Charges, OtherCharges) => {

    setcharges(Charges);
    setothercharges(OtherCharges)

  }

  const navigation = useNavigate();

const handleSubmitData = async () => {

  // axiosInstance.post('/api/admin/billing/addbilling' , {lastdate, search , name , address , contact,
  //     block , plotsize , charges , othercharges, dueamount , totalamount , specialcharges , ledgerid
  //   }).then(() => {

  //     alert('data addedd');
  //     navigation('/billinglist');
  //   })

  context.setactiveloader(true);

  try {

    const res = await axiosInstance.put(`/api/admin/billing/updatelistedit/${ledgerid}` , 
    {arearamount,  totalamount ,dueamount, specialcharges , remarks });

    if (res.data.success) {

      alert('Bill Updated Succesfully');
      navigation('/billinglist');
    }
    
  } catch (error) {

    if (error.response) {

      alert(error.response.data.msg)
    } else {

      alert('Server is not responding')
    }
    
  } finally {

    context.setactiveloader(false)
  }
}

        useEffect(() => {
      
              GetData();
              GetCharges();
              GetLastDate();
              context.setheaderpage(true);
      
          },[]);

          console.log("listdata" , listdata)

          const ArearAmountChange = (e) => {

            const value = e.target.value;

            setarearamount(value);
            settotalamount2(Number(value)+Number(dueamount)+Number(specialcharges))
          }

          console.log("arearamount" , arearamount);


  return (
    <>
      <div className="container-fluid">

    
    {/* Registration Search */}
    <div className="row mb-3">
      <div className="col-12 position-relative">
        
        <label className="form-label">Registration Number</label>

        <input
          type="text"
          onClick={handleActive}
          className="form-control"
          value={search}
          onChange={handleSearch}
        />

        <div className={`reglist2 ${active ? 'active' : ''}`}>
          
          <span
            style={{
              cursor: "pointer",
              position: "absolute",
              right: "10px",
              top: "5px"
            }}
            onClick={() => setactive(false)}
          >
            X
          </span>

          <ul className="list-group mt-2">

            {listdata.length !== 0 &&
              listdata
                .filter((data) => {
                  if (search === '') {
                    return data.RegNo;
                  } else {
                    return data.RegNo
                      .toLowerCase()
                      .includes(search.toLowerCase());
                  }
                })
                .map((data) => (

                  <Button
                    key={data.ledger_id}
                    onClick={() =>
                      handleSelect(
                        data.RegNo,
                        data.ledger_id,
                        data.Name,
                        data.Adress,
                        data.Contact,
                        data.misc1,
                        data.Plot_Size,
                        data.Charges,
                        data.other_charges,
                        data.arear_Amount,data.Due_Amount,
                        data.Total_Amount,
                        data.Rec_Amount,data.Bal_Amount,data.Surcharge,data.Special_Charges
                      )
                    }
                  >
                    <li
                      className="list-group-item"
                      style={{
                        cursor: "pointer",
                        listStyle: "none"
                      }}
                    >
                      {data.RegNo}
                    </li>
                  </Button>

                ))}
          </ul>
        </div>
      </div>
    </div>

    {/* Form Fields */}
    <div className="row g-3">

      {/* Date */}
      <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Date</label>
        <input type="date" className="form-control" value={lastdate} />
      </div>

      {/* Name */}
      <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Name</label>
        <input type="text" className="form-control" value={name} />
      </div>

      {/* Address */}
      <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Address</label>
        <input type="text" className="form-control" value={address} onChange={(e) => setaddress(e.target.value)} />
      </div>

      {/* Contact */}
      <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Contact</label>
        <input type="text" className="form-control" value={contact} />
      </div>

      {/* Block */}
      <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Block</label>
        <input type="text" className="form-control" value={block} />
      </div>

      {/* Charges Select */}
      {/* <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Plot Size</label>

        <select
          className="form-select"
          value={chargesid}
          onChange={handleChangeCharges}
        >
          <option value="">Select Plot Size</option>
          {listcharges.length !== 0 &&
            listcharges.map((data) => (
              <option
                key={data.ChargesID}
                onClick={() =>
                  handleCharges(data.Charges, data.OtherCharges)
                }
                value={data.ChargesID}
              >
                {data.PlotSize}
              </option>
            ))}
        </select>
      </div> */}

       <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Plot Size</label>
 <input
          type="text"
          className="form-control"
          value={plotsize}
          
        />
              </div>


      {/* Charges */}
      <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Charges</label>
        <input
          type="number"
          className="form-control"
          value={charges}
          onChange={handleChangeCharges}
        />
      </div>

      {/* Other Charges */}
      <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Other Charges</label>
        <input
          type="number"
          className="form-control"
          value={othercharges}
        />
      </div>

      {/* Arear Amount */}
      <div className="col-12 col-md-6 col-lg-4">
        <label className="form-label">Arear Amount</label>
        <input
          type="number"
          className="form-control"
          value={arearamount}
          onChange={ArearAmountChange}
        />
      </div>

      {/* Due Amount */}
      <div className="col-12 col-md-6 col-lg-6">
        <label className="form-label">Due Amount</label>
        <input
          type="number"
          className="form-control"
          value={dueamount}
        />
      </div>

      {/* Total Amount */}
      <div className="col-12 col-md-6 col-lg-6">
        <label className="form-label">Total Amount</label>
        <input
          type="number"
          className="form-control d-none"
          value={totalamount}
        />
         <input
          type="number"
          className="form-control"
          value={totalamount2}
        />
      </div>

      {/* Receive Amount */}
      <div className="col-12 col-md-6 col-lg-4">
        {/* <label className="form-label">Receive Amount</label> */}
        <input
          type="number"
          className="form-control d-none"
          value={recamount}
        />
      </div>

      {/* Balance Amount */}
      <div className="col-12 col-md-6 col-lg-4">
        {/* <label className="form-label">Balance Amount</label> */}
        <input
          type="number"
          className="form-control d-none"
          value={balamount}
        />
      </div>

      {/* Surcharge */}
      <div className="col-12 col-md-6 col-lg-4">
        {/* <label className="form-label">Surcharge Amount</label> */}
        <input
          type="number"
          className="form-control d-none"
          value={surcharge}
        />
      </div>

      {/* Under Construction */}
      <div className="col-12 col-md-6 col-lg-4">
        {/* <label className="form-label">          UnderConstruction Amount        </label> */}

        <input
          type="number"
          className="form-control d-none"
          value={specialcharges}
          onChange={(e) =>
            setspecialcharges(e.target.value)
          }
        />
      </div>

      <div className="col-12 col-md-12 col-lg-12">
        <label className="form-label">
          Remarks
        </label>

        <textarea
          type="text"
          className="form-control"
          value={remarks}
          onChange={(e) =>  setremarks(e.target.value)
          }
        />
      </div>

      <div className="col-12 col-md-6 col-lg-4">
       <button onClick={handleSubmitData}  className='btn btn-primary w-100'>Update Bill</button>
      </div>

    </div>
  
</div>
    </>
  )
}

export default BillEdit