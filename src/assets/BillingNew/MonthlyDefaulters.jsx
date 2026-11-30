
import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../MyContext';
import axiosInstance from '../../api/axiosInstance';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router';
import day from 'dayjs';



function MonthlyDefaulters() {
  const context = useContext(MyContext);
  const [listcharges , setlistcharges] = useState([]);
  const [lastdate , setlastdate] = useState();
  const [listledger , setlistledger] = useState([]);
  const [totalarears , settotalarears] = useState();

  const GetLedger = async () => {
  
      context.setactiveloader(true);
  
      
  
      try {
  
          const res = await axiosInstance.get(`/api/admin/billing/monthlydefaulters`);
  
          if (res.data.success) {
  
              setlistledger(res.data.Data);  

              const getarears = res.data.Data.reduce((accu , amount) => {

                return accu + Number(amount.Arear_Amount)

              },0);

              settotalarears(getarears)
  
              }
          
      } catch (error) {
  
          alert(error.response.data.msg)
       
         console.log(error)
        
          
      } finally {
  
          context.setactiveloader(false);
        
          
      }
  
  
      }

      console.log("totalarears" , totalarears);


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
    setremarks("Amount Waive off by "+ localStorage.getItem('username'));
    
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
              GetLedger();
              context.setheaderpage(true);
      
          },[]);

          console.log("listledger" , listledger)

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
    <div className="row mb-3 d-none">
      <div className="col-12 position-relative">
        
        <label className="form-label">Registration Number</label>

        <input
          type="text"
          onClick={handleActive}
          className="form-control"
          value={search}
          onChange={handleSearch}
        />

        <div className={`reglist3 ${active ? 'active' : ''}`}>
          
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

     <div className="row g-3">
      <div className="col-12 col-md-12 col-lg-12">
       <h1>New Defaulters</h1>
</div>

</div>

    <div className="row mb-3">
      <div className="col-12 position-relative">
        <table className='table table-responsive table-bordered table-striped'>
            <thead>
                <tr>
                    <th>Sr#</th>
                    <th>Name</th>
                    <th>Registration No</th>
                    <th>Arear Amount</th>
                    <th>Total Amount</th>
                    <th>Contact</th>
                    <th>Remarks</th>
                </tr>
            </thead>
            <tbody>
               {listledger.length !== 0 && listledger.map((data) => (
                 <tr>
                    <td>{data.SrNo}</td>
                    <td>{data.Name}</td>
                    <td>{data.RegNo}</td>
                    <td>{Math.trunc(data.Arear_Amount).toLocaleString()}</td>
                    <td>{Math.trunc(data.Total_Amount).toLocaleString()}</td>
                    <td>{data.Contact}</td>
                    <td>{data.Remarks}</td>
                </tr>
               ))}
               {/* <tr>
                <td className='fw-bold'>Total</td>
                    <td></td>
                    <td></td>
                    <td className='fw-bold'>{Math.trunc(totalarears).toLocaleString()}</td>
                    <td></td>
                    <td></td>
                    <td></td>
               </tr> */}
            </tbody>
        </table>
        </div>
      </div>

   
   
</div>
    </>
  )
}

export default MonthlyDefaulters