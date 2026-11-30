import React, { useContext, useEffect, useState } from "react";
import { MyContext } from "../../MyContext";
import { useNavigate } from "react-router";
import { Button } from "@mui/material";
import axiosInstance from "../../api/axiosInstance";
import transferimage from "/transferimage.jpg.jpeg";

import Webcam from "react-webcam";


  const videoConstraints = {
  width: 1280,
  height: 720,
  facingMode: "user"
};



const MemberTransferForm = () => {

  const [imagedata , setimagedata] = useState();
  const [startcamera , setstartcamera] = useState(false);

  const webcamRef = React.useRef(null);
  const capture = React.useCallback(
    () => {
      const imageSrc = webcamRef.current.getScreenshot();
      setimagedata(imageSrc);
    },
    [webcamRef]
  );


  const imageurl = import.meta.env.VITE_API_BASE_URL;

   const [bookingid, setbookingid] = useState("");
  const [regno, setregno] = useState("");
  const [block, setblock] = useState("");
  const [plotno, setplotno] = useState();
  const [firstname, setfirstname] = useState("");
  const [fathername, setfathername] = useState("");
  const [husbandname, sethusbandname] = useState("");
  const [contactno, setcontactno] = useState("");
  const [plotsize, setplotsize] = useState("");
  const [dob, setdob] = useState();
  const [cnic, setcnic] = useState("");
  const [bookingdate, setbookingdate] = useState();
  const [registrydate, setregistrydate] = useState();
  const [address, setaddress] = useState("");
  const [cityname, setcityname] = useState("");
  const [statusid, setstatusid] = useState();
  const [plotprice, setplotprice] = useState();
  const [plotpricedue, setplotpricedue] = useState();
  const [plotpricerec, setplotpricerec] = useState();
  const [plotsurcharge, setplotsurcharge] = useState();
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


  const [bname, setbname] = useState('');
const [bfatername, setbfatername] = useState('');
const [bgender, setbgender] = useState('');
const [bname2, setbname2] = useState('');
const [bfatername2, setbfatername2] = useState('');
const [bgender2, setbgender2] = useState('');
const [baddress, setbaddress] = useState('');
const [bcity, setbcity] = useState('');
const [bcnic, setbcnic] = useState('');
const [bcnic2, setbcnic2] = useState('');
const [bcontact, setbcontact] = useState('');
const [bemail, setbemail] = useState('');
const [bnomineename, setbnomineename] = useState('');
const [bnomineerelation, setbnomineerelation] = useState('');
const [bnomineecontact, setbnomineecontact] = useState('');
const [imagepath, setimagepath] = useState('');

const [psinst1, setpsinst1] = useState();
const [pamount1, setpamount1] = useState();

const [psinst2, setpsinst2] = useState();
const [pamount2, setpamount2] = useState();

const [psinst3, setpsinst3] = useState();
const [pamount3, setpamount3] = useState();

const [psinst4, setpsinst4] = useState();
const [pamount4, setpamount4] = useState();

const [psinst5, setpsinst5] = useState(100);
const [pamount5, setpamount5] = useState();

const [bnomineecontact2, setbnomineecontact2] = useState('');
const [bnomineename2, setbnomineename2] = useState('');
const [bnomineerelation2, setbnomineerelation2] = useState('');

const [remarks1, setremarks1] = useState('');
const [remarks2, setremarks2] = useState('');
const [remarks3, setremarks3] = useState('');
const [remarks4, setremarks4] = useState('');
const [remarks5, setremarks5] = useState('Transfer');
const [filestatus , setfilestatus] = useState('Pending');

const [note, setnote] = useState('');
    const [relation, setrelation] = useState("");
    const [buyerrelation , setbuyerrelation] = useState("");





    const [imagepreview , setimagepreview] = useState('');
    const [image , setimage] = useState();

    const handleFileChange = (e) => {

        const file = e.target.files[0];
        const imagelink = URL.createObjectURL(file);
        setimagepreview(imagelink);
        setimage(file);
        console.log("file" , file);
        console.log("imagelink", imagepreview);
        }

        const [buyerlist , setbuyerlist] = useState([]);

const GetBuyerData = async () => {
  
      context.setactiveloader(true);
  
      try {
  
          const res = await axiosInstance.get(`/api/admin/booking/getbuyerdata`);
  
          if (res.data.success) {
  
              setbuyerlist(res.data.Data[0]); 
              setbname(res.data.Data[0].bname);
setbfatername(res.data.Data[0].bfatername);
setbgender(res.data.Data[0].bgender);

setbname2(res.data.Data[0].bname2);
setbfatername2(res.data.Data[0].bfatername2);
setbgender2(res.data.Data[0].bgender2);

setbaddress(res.data.Data[0].baddress);
setbcity(res.data.Data[0].bcity);

setbcnic(res.data.Data[0].bcnic);
setbcnic2(res.data.Data[0].bcnic2);

setbcontact(res.data.Data[0].bcontact);
setbemail(res.data.Data[0].bemail);

setbnomineename(res.data.Data[0].bnomineename);
setbnomineerelation(res.data.Data[0].bnomineerelation);
setbnomineecontact(res.data.Data[0].bnomineecontact);

setimagepath(res.data.Data[0].ImagePath);
setimagepreview(res.data.Data[0].ImagePath);


setpamount5(res.data.Data[0].pamount5);

setbnomineecontact2(res.data.Data[0].bnomineecontact2);
setbnomineename2(res.data.Data[0].bnomineename2);
setbnomineerelation2(res.data.Data[0].bnomineerelation2);


setremarks5(res.data.Data[0].remarks5);

setnote(res.data.Data[0].Note);
setfilestatus(res.data.Data[0].filestatus);   
setimagedata(res.data.Data[0].imagedata);  
setbuyerrelation(res.data.Data[0].BuyerRelation);         
  
              }
          
      } catch (error) {
  
         if (error.response) {

           alert(error.response.data.msg)
       
         console.log(error)
        
         }
          
      } finally {
  
          context.setactiveloader(false);
        
          
      }
            console.log("buyerlist" , buyerlist);

      
      }

      console.log("imagepath" , imagepath);

    const [balamount, setbalamount] = useState("");
        const [active , setactive] = useState(false);
         const [search , setsearch] = useState('');
  
  const [listdata , setlistdata] = useState([]);
  const [listtransfer , setlisttransfer] = useState([]);


  const context = useContext(MyContext);
  const navigation = useNavigate();
          const [ledgerid , setledgerid] = useState();
          console.log("ledgerid" , ledgerid);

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
                GetBuyerData();

                 const handleKeyPress = (event) => {

      if (event.key === "Escape") {
       setactive(false)
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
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

    if (regno === '') {

      alert('Please Enter Seller Complete Details');
      return;
    }


    // const formdata = new FormData();

    // formdata.append("regno" , regno);
    // //formdata.append("image" , image);
    // formdata.append("imagedata" , imagedata);

     const res = await axiosInstance.post(`/api/admin/booking/createplottransfer`, {regno,firstname,
      fathername,gender, address,cityname,cnic,plotno,block,plotsize,
       plotprice,plotpricerec,plotpricedue,contactno,dob, bookingdate,registrydate,
    bname,
    bfatername, bgender, bname2,bfatername2,bgender2,
    baddress,bcity,bcnic,bcnic2,bcontact,bemail, bnomineename,bnomineerelation, 
    bnomineecontact,psinst5, pamount5,bnomineecontact2,bnomineename2,bnomineerelation2,
remarks1, remarks2,
    remarks3, remarks4, remarks5, note,imagedata, relation , buyerrelation, filestatus});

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
                  onChange={(e) => setcnic(e.target.value)}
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

      
        <div className="text-end">
                 </div>

      </form>
<div>

     <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Buyer Data</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">

  <div className="col-md-4">
    <label className="form-label">Buyer Name</label>
    <input
      type="text"
      className="form-control"
      value={bname}
      onChange={(e) => setbname(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Buyer Father Name</label>
    <input
      type="text"
      className="form-control"
      value={bfatername}
      onChange={(e) => setbfatername(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Buyer Gender</label>
    <input
      type="text"
      className="form-control"
      value={bgender}
      onChange={(e) => setbgender(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Buyer Name 2</label>
    <input
      type="text"
      className="form-control"
      value={bname2}
      onChange={(e) => setbname2(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Buyer Father Name 2</label>
    <input
      type="text"
      className="form-control"
      value={bfatername2}
      onChange={(e) => setbfatername2(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Buyer Gender 2</label>
    <input
      type="text"
      className="form-control"
      value={bgender2}
      onChange={(e) => setbgender2(e.target.value)}
    />
  </div>

  <div className="col-md-6">
    <label className="form-label">Buyer Address</label>
    <input
      type="text"
      className="form-control"
      value={baddress}
      onChange={(e) => setbaddress(e.target.value)}
    />
  </div>

  <div className="col-md-6">
    <label className="form-label">Buyer City</label>
    <input
      type="text"
      className="form-control"
      value={bcity}
      onChange={(e) => setbcity(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Buyer CNIC</label>
    <input
      type="text"
      className="form-control"
      value={bcnic}
      onChange={(e) => setbcnic(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Buyer CNIC 2</label>
    <input
      type="text"
      className="form-control"
      value={bcnic2}
      onChange={(e) => setbcnic2(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Buyer Contact</label>
    <input
      type="text"
      className="form-control"
      value={bcontact}
      onChange={(e) => setbcontact(e.target.value)}
    />
  </div>

  <div className="col-md-6">
    <label className="form-label">Buyer Email</label>
    <input
      type="email"
      className="form-control"
      value={bemail}
      onChange={(e) => setbemail(e.target.value)}
    />
  </div>

   <div className="col-md-3">
                <label className="form-label">Relation</label>
               <select className="form-select" name="" id="" value={buyerrelation} onChange={(e) => setbuyerrelation(e.target.value)}> 
                <option value="">{buyerrelation}</option>
                <option value="S/O">S/O</option>
                <option value="D/O">D/O</option>
                <option value="W/O">W/O</option>
               </select>
              </div>

 
</div>
          </div>
        </div>
 <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Nominee Data</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">


  <div className="col-md-3">
    <label className="form-label">Nominee Name</label>
    <input
      type="text"
      className="form-control"
      value={bnomineename}
      onChange={(e) => setbnomineename(e.target.value)}
    />
  </div>

  <div className="col-md-3">
    <label className="form-label">Nominee Relation</label>
    <input
      type="text"
      className="form-control"
      value={bnomineerelation}
      onChange={(e) => setbnomineerelation(e.target.value)}
    />
  </div>

  <div className="col-md-3">
    <label className="form-label">Nominee Contact</label>
    <input
      type="text"
      className="form-control"
      value={bnomineecontact}
      onChange={(e) => setbnomineecontact(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Nominee Contact 2</label>
    <input
      type="text"
      className="form-control"
      value={bnomineecontact2}
      onChange={(e) => setbnomineecontact2(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Nominee Name 2</label>
    <input
      type="text"
      className="form-control"
      value={bnomineename2}
      onChange={(e) => setbnomineename2(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Nominee Relation 2</label>
    <input
      type="text"
      className="form-control"
      value={bnomineerelation2}
      onChange={(e) => setbnomineerelation2(e.target.value)}
    />
  </div>


</div>
          </div>
        </div>
 <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Payment Details</h5>
          </div>

          <div className="card-body">
            <div className="row g-3">

 
  {/* Installments */}

  <div className="col-md-4">
    <label className="form-label">Remarks</label>
    <input
      type="text"
      className="form-control"
      value={remarks5}
      onChange={(e) => setremarks5(e.target.value)}
    />
  </div>


  
  <div className="col-md-4">
    <label className="form-label">%</label>
    <input
      type="number"
      className="form-control"
      value={psinst5}
      onChange={(e) => setpsinst5(e.target.value)}
    />
  </div>

  <div className="col-md-4">
    <label className="form-label">Amount</label>
    <input
      type="number"
      className="form-control"
      value={pamount5}
      onChange={(e) => setpamount5(e.target.value)}
    />
  </div>

</div>

<div className="row g-3">
<div className="col-md-12">
    <label className="form-label">Note</label>
    <textarea
      className="form-control"
      rows="3"
      value={note}
      onChange={(e) => setnote(e.target.value)}
    ></textarea>
  </div>

</div>
          </div>
        </div>

        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Upload Image</h5>
          </div>

          <div className="card-body">
<div className="row g-3">
<div className="col-md-12 d-flex align-items-center justify-content-center p-4 flex-column gap-4">

 
    {/* <div>
        <img src={imagepreview} alt="" />
    </div>
    <div>
      <img src={`${imageurl}/uploads/${imagepreview}`} alt="" />
    </div>
    <div>
        <input type="file" onChange={handleFileChange} />
    </div> */}

    {
      startcamera ? '' : <div>
      <img src={imagedata} alt="" />
    </div>
    }

   

    
    

    {startcamera && <div>
      <div>
        <Webcam
        audio={false}
        height={500}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width={720}
        videoConstraints={videoConstraints}
      />
      </div>
      <div>
        <button className="btn btn-success w-100"
       onClick={capture}>Capture photo</button>
      </div>
      </div>
      
      }

       {
      startcamera ? <button className="btn btn-danger w-100"
       onClick={() => setstartcamera(false)}>Turn Off Live Camera</button> :
      <button className="btn btn-primary w-100"
       onClick={() => setstartcamera(true)}>Start Live Camera</button>
    }
  </div>

</div>
          </div>
        </div>

          <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">File Processing</h5>
          </div>

          <div className="card-body">
<div className="row g-3">
<div className="col-md-12">
   <select name="" className="form-select" id="" value={filestatus} onChange={(e) => setfilestatus(e.target.value)}>
    <option value="">{filestatus}</option>
    <option value="Pending">Pending</option>
    <option value="Completed">Completed</option>
   </select>
  </div>

</div>
          </div>
        </div>

    <div>
       <button onClick={handlesubmit} className="btn btn-primary px-4">
            Update Details
          </button>
    </div>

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

export default MemberTransferForm;