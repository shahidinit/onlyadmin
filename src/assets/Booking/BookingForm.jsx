import React, { useContext, useEffect, useState } from "react";
import { MyContext } from "../../MyContext";
import { useNavigate } from "react-router";
import { Button } from "@mui/material";
import axiosInstance from "../../api/axiosInstance";

const BookingForm = () => {

  // Booking Details States
  const [bookingid, setbookingid] = useState("");
  const [regno, setregno] = useState("");
  const [block, setblock] = useState("");
  const [plotno, setplotno] = useState("");
  const [firstname, setfirstname] = useState("");
  const [fathername, setfathername] = useState("");
  const [husbandname, sethusbandname] = useState("");
  const [contactno, setcontactno] = useState("");
  const [plotsize, setplotsize] = useState("");
  const [dob, setdob] = useState("");
  const [cnic, setcnic] = useState("");
  const [bookingdate, setbookingdate] = useState("");
  const [registrydate, setregistrydate] = useState("");
  const [address, setaddress] = useState("");
  const [cityname, setcityname] = useState("");
  const [statusid, setstatusid] = useState("");
  const [plotprice, setplotprice] = useState("");
  const [plotpricedue, setplotpricedue] = useState("");
  const [plotpricerec, setplotpricerec] = useState("");
  const [plotsurcharge, setplotsurcharge] = useState("");
  const [gender, setgender] = useState("");
  const [filelink, setfilelink] = useState("");
  const [fileavail, setfileavail] = useState("");
  const [isregletter, setisregletter] = useState("");
  const [billingstatus, setbillingstatus] = useState("");

  // NOC Details States
  const [waterconnection, setwaterconnection] = useState("");
  const [gasnoc, setgasnoc] = useState("");
  const [wapdanoc, setwapdanoc] = useState("");
  const [netmeteringnoc, setnetmeteringnoc] = useState("");
  const [mapfee, setmapfee] = useState("");

  // Nominee Details States
  const [nomineename, setnomineename] = useState("");
  const [nomineecontact, setnomineecontact] = useState("");
  const [nomineenic, setnomineenic] = useState("");
  const [nomineerelation, setnomineerelation] = useState("");
    const [relation, setrelation] = useState("");


  // Maintenance Charges State
  const [balamount, setbalamount] = useState("");
        const [active , setactive] = useState(false);
         const [search , setsearch] = useState('');
  
  const [listdata , setlistdata] = useState([]);
  const [listtransfer , setlisttransfer] = useState([]);


  const context = useContext(MyContext);
  const navigation = useNavigate();
          const [ledgerid , setledgerid] = useState();
          console.log("ledgerid" , ledgerid);
          console.log("listdata" , listdata);


   const GetTransfer = async () => {
  
      context.setactiveloader(true);
  
      
  
      try {
  
          const res = await axiosInstance.get(`/api/admin/booking/transfer-list/${ledgerid}`);
  
          if (res.data.success) {
  
              setlisttransfer(res.data.Data);  
  
              }
          
      } catch (error) {
  
          alert(error.response.data.msg)
       
         console.log(error)
        
          
      } finally {
  
          context.setactiveloader(false);
        
          
      }
  
  
      }
console.log("listtransfer" , listtransfer);

   const GetData = async () => {
  
      context.setactiveloader(true);
  
      
  
      try {
  
          const res = await axiosInstance.get('/api/admin/booking/booking-list');
  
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

      const handleCninChange = (e) => {

        ///3520224969025

        let value = e.target.value;

        // if(value.length > 5 && value.length <= 12) {

        //   value= `${value.slice(0,5)}-${value.slice(5)}`;
        // } else if (value.length > 12) {

        //   value = `${value.slice(0,5)}-${value.slice(5,12)}-${value.slice(12,13)}`
        // }

        setcnic(value);
      }


   const handleActive = () => {

    setactive(true)
  }

  const handleSearch = (e) => {

    const value = e.target.value;

    setsearch(value);
    
  }

  const handleSelect = (
  RegNo,
  BookingID,
  Address,
  Bal_Amount,
  BillingStatus,
  Block,
  BookingDate,
  cnic,
  CityName,
  ContactNo,
  dob,
  FatherName,
  FileAvail,
  FirstName,
  GasNoc,
  Gender,
  HusbandName,
  IsRegLetter,
  MapFee,
  NetMeteringNoc,
  NomineeContact,
  NomineeNIC,
  NomineeName,
  NomineeRelation,
  PlotNo,
  PlotPrice,
  PlotPriceDue,
  PlotPriceRec,
  PlotSize,
  PlotSurcharge,
  RegistryDate,
  WapdaNoc,
  WaterConnection,
  Relation
) => {

  setactive(false);

  // Search & IDs
  setsearch(RegNo);
  setledgerid(BookingID);
  setbookingid(BookingID);

  // Booking Details
  setregno(RegNo);
  setaddress(Address);
  setbillingstatus(BillingStatus);
  setblock(Block);
  setbookingdate(BookingDate);
  setcnic(cnic);
  setcityname(CityName);
  setcontactno(ContactNo);
  setdob(dob);
  setfathername(FatherName);
  setfileavail(FileAvail);
  setfirstname(FirstName);
  setgender(Gender);
  sethusbandname(HusbandName);
  setisregletter(IsRegLetter);
  setplotno(PlotNo);
  setplotprice(PlotPrice);
  setplotpricedue(PlotPriceDue);
  setplotpricerec(PlotPriceRec);
  setplotsize(PlotSize);
  setplotsurcharge(PlotSurcharge);
  setregistrydate(RegistryDate);

  // NOC Details
  setwaterconnection(WaterConnection);
  setgasnoc(GasNoc);
  setwapdanoc(WapdaNoc);
  setnetmeteringnoc(NetMeteringNoc);
  setmapfee(MapFee);

  // Nominee Details
  setnomineename(NomineeName);
  setnomineecontact(NomineeContact);
  setnomineenic(NomineeNIC);
  setnomineerelation(NomineeRelation);

  // Maintenance Charges
  setbalamount(Bal_Amount);
  setrelation(Relation);
};

     useEffect(() => {
        
                GetData();
                context.setheaderpage(true);
        
            },[]);

            useEffect(() => {

                if (ledgerid) {

                    GetTransfer();
                }

            },[ledgerid])
  



  const handlesubmit = async () => {

    context.setactiveloader(true);

   try {

     const res = await axiosInstance.put(`/api/admin/booking/booking-update/${ledgerid}`, {regno,address,billingstatus,block,
bookingdate,cnic,cityname,contactno,dob,fathername,fileavail,firstname,gasnoc,gender,husbandname,isregletter,mapfee,
netmeteringnoc,nomineecontact,nomineenic,nomineename,nomineerelation,plotno,plotprice,plotpricedue,plotpricerec,plotsize,
plotsurcharge,registrydate,wapdanoc,waterconnection,relation });

  if (res.data.success) {

    alert(res.data.msg);
  }
    
   } catch (error) {

    if (error.response) {

        alert(error.response.data.msg)
        console.log(error);
    } else {

        alert('Server is not responding')
    }
    
   } finally {

    context.setactiveloader(false);
   }


  };

  return (
    <div className="container-fluid py-3">
        
      <form>

        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Search By Registration Number</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">

              <div className="col-md-12">
                  <label className="form-label">Registration Number</label>

        <input
          type="text"
          onClick={handleActive}
          className="form-control"
          value={search}
          onChange={handleSearch}
        />

        <div className={`reglist4 ${active ? 'active' : ''}`}>
          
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
                    key={data.BookingID}
                    onClick={() => handleSelect(
                        data.RegNo,
                        data.BookingID,
                        data.Address,
                        data.Bal_Amount,
                        data.BillingStatus,
                        data.Block,
                        data.BookingDate,
                        data.cnic,
                        data.CityName,
                        data.ContactNo,
                        data.dob,
                        data.FatherName,
                        data.FileAvail,
                        data.FirstName, 
                        data.GasNoc,
                        data.Gender, 
                        data.HusbandName,
                        data.IsRegLetter,
                        data.MapFee,
                        data.NetMeteringNoc,
                        data.NomineeContact, 
                        data.NomineeNIC,
                        data.NomineeName,
                        data.NomineeRelation,
                        data.PlotNo,
                        data.PlotPrice,
                        data.PlotPriceDue,
                        data.PlotPriceRec,
                        data.PlotSize,
                        data.PlotSurcharge,
                        data.RegistryDate,
                        data.WapdaNoc,
                        data.WaterConnection,
                        data.Relation
                    )}>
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
          </div>
        </div>


        {/* Booking Details */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Booking Details</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">

              <div className="col-md-3">
                <label className="form-label">Booking ID</label>
                <input
                  type="text"
                  className="form-control"
                  value={bookingid}
                  onChange={(e) => setbookingid(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Reg No</label>
                <input
                  type="text"
                  className="form-control"
                  value={regno}
                  onChange={(e) => setregno(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Block</label>
                <input
                  type="text"
                  className="form-control"
                  value={block}
                  onChange={(e) => setblock(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Plot No</label>
                <input
                  type="text"
                  className="form-control"
                  value={plotno}
                  onChange={(e) => setplotno(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={firstname}
                  onChange={(e) => setfirstname(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Father Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={fathername}
                  onChange={(e) => setfathername(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Husband Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={husbandname}
                  onChange={(e) => sethusbandname(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Contact No</label>
                <input
                  type="text"
                  className="form-control"
                  value={contactno}
                  onChange={(e) => setcontactno(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Plot Size</label>
                <input
                  type="text"
                  className="form-control"
                  value={plotsize}
                  onChange={(e) => setplotsize(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">DOB</label>
                <input
                  type="date"
                  className="form-control"
                  value={dob}
                  onChange={(e) => setdob(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">CNIC</label>
                <input
                  type="text"
                  className="form-control"
                  value={cnic}
                  onChange={handleCninChange}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Booking Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={bookingdate}
                  onChange={(e) => setbookingdate(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Registry Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={registrydate}
                  onChange={(e) => setregistrydate(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  value={address}
                  onChange={(e) => setaddress(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">City Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={cityname}
                  onChange={(e) => setcityname(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Status ID</label>
                <input
                  type="text"
                  className="form-control"
                  value={statusid}
                  onChange={(e) => setstatusid(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Plot Price</label>
                <input
                  type="number"
                  className="form-control"
                  value={plotprice}
                  onChange={(e) => setplotprice(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Plot Price Due</label>
                <input
                  type="number"
                  className="form-control"
                  value={plotpricedue}
                  onChange={(e) => setplotpricedue(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Plot Price Received</label>
                <input
                  type="number"
                  className="form-control"
                  value={plotpricerec}
                  onChange={(e) => setplotpricerec(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Plot Surcharge</label>
                <input
                  type="number"
                  className="form-control"
                  value={plotsurcharge}
                  onChange={(e) => setplotsurcharge(e.target.value)}
                />
              </div>

                <div className="col-md-3">
                <label className="form-label">Gender</label>
               <select className="form-select" name="" id="" value={gender} onChange={(e) => setgender(e.target.value)}> 
                <option value="">{gender}</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
               </select>
              </div>

               <div className="col-md-3">
                <label className="form-label">Relation</label>
               <select className="form-select" name="" id="" value={relation} onChange={(e) => setrelation(e.target.value)}> 
                <option value="">{relation}</option>
                <option value="S/O">S/O</option>
                <option value="D/O">D/O</option>
                <option value="W/O">W/O</option>
               </select>
              </div>

            </div>
          </div>
        </div>

        {/* NOC Details */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-success text-white">
            <h5 className="mb-0">NOC Details</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Water Connection</label>
                <input
                  type="text"
                  className="form-control"
                  value={waterconnection}
                  onChange={(e) => setwaterconnection(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Gas NOC</label>
                <input
                  type="text"
                  className="form-control"
                  value={gasnoc}
                  onChange={(e) => setgasnoc(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Wapda NOC</label>
                <input
                  type="text"
                  className="form-control"
                  value={wapdanoc}
                  onChange={(e) => setwapdanoc(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Net Metering NOC</label>
                <input
                  type="text"
                  className="form-control"
                  value={netmeteringnoc}
                  onChange={(e) => setnetmeteringnoc(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Map Fee</label>
                <input
                  type="number"
                  className="form-control"
                  value={mapfee}
                  onChange={(e) => setmapfee(e.target.value)}
                />
              </div>

            </div>
          </div>
        </div>

        {/* Nominee Details */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-info text-white">
            <h5 className="mb-0">Nominee Details</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">

              <div className="col-md-3">
                <label className="form-label">Nominee Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={nomineename}
                  onChange={(e) => setnomineename(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Nominee Contact</label>
                <input
                  type="text"
                  className="form-control"
                  value={nomineecontact}
                  onChange={(e) => setnomineecontact(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Nominee NIC</label>
                <input
                  type="text"
                  className="form-control"
                  value={nomineenic}
                  onChange={(e) => setnomineenic(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Nominee Relation</label>
                <input
                  type="text"
                  className="form-control"
                  value={nomineerelation}
                  onChange={(e) => setnomineerelation(e.target.value)}
                />
              </div>

            </div>
          </div>
        </div>

        {/* Maintenance Charges */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">Maintenance Charges</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Balance Amount</label>
                <input
                  type="number"
                  className="form-control"
                  value={balamount}
                  onChange={(e) => setbalamount(e.target.value)}
                />
              </div>

            </div>
          </div>
        </div>

        <div className="text-end">
                 </div>

      </form>
       <button onClick={handlesubmit} className="btn btn-primary px-4">
            Update Details
          </button>
<div>

     {listtransfer.length !== 0 ? <div className="card shadow-sm mb-4 mt-3">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">Transfer Details</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">

              <table>
        <thead>
            <tr>
                <th>Member</th>
                <th>Transferee</th>
                <th>Transfer Date</th>
                <th>Registry Date</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody>
           {listtransfer.length !== 0 && listtransfer.map((data) => (
             <tr>
                <td>{data.Member}</td>
                <td>{data.Transferee}</td>
                <td>{data.TDate}</td>
                <td>{data.RDate}</td>
                <td>{data.Remarks}</td>

            </tr>
           ))}
        </tbody>
    </table>

            </div>
          </div>
        </div> : ''}

   
</div>
    </div>
  );
};

export default BookingForm;