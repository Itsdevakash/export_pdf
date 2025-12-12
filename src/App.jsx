import moment from 'moment'
import React from 'react'
import autoTable from 'jspdf-autotable'
import jsPDF from 'jspdf'

const App = () => {
  const data = [
    {
        "id": "puqRAEOiYRD2wuwPHmzo-",
        "fullName": "Keith Feest",
        "email": "Dino_Hintz92@yahoo.com",
        "mobile": "+14117861592",
        "gender": "Gender neutral",
        "address": "26830 Casandra Mews Apt. 860",
        "city": "East Veronicashire",
        "state": "Massachusetts",
        "country": "Ethiopia",
        "pincode": "56023-1011",
        "createAt": "2025-04-26T04:57:48.899Z"
    },
    {
        "id": "Yh6sz_WW5Dw3r_cg__cKV",
        "fullName": "Jacquelyn Mitchell",
        "email": "Isai25@gmail.com",
        "mobile": "+14013309574",
        "gender": "Cisgender female",
        "address": "7759 Martin Luther King Drive Suite 274",
        "city": "Emmerichburgh",
        "state": "New Hampshire",
        "country": "Saint Vincent and the Grenadines",
        "pincode": "88386",
        "createAt": "2026-02-08T02:10:22.392Z"
    },
    {
        "id": "XbwRaLCakmKQ0iAHl0Tm_",
        "fullName": "Jan Labadie",
        "email": "Christelle44@gmail.com",
        "mobile": "+19664171035",
        "gender": "Transsexual female",
        "address": "674 Cross Street Suite 809",
        "city": "New Garrisonshire",
        "state": "Indiana",
        "country": "Switzerland",
        "pincode": "33061",
        "createAt": "2026-06-17T22:05:32.973Z"
    },
    {
        "id": "SVBRlIKmOB8hoTEZZT67Z",
        "fullName": "Jan Kuhlman",
        "email": "Johnnie.Feeney@gmail.com",
        "mobile": "+16555007338",
        "gender": "T* man",
        "address": "601 Gussie Cliffs Apt. 562",
        "city": "Mesa",
        "state": "South Carolina",
        "country": "Thailand",
        "pincode": "33653",
        "createAt": "2025-04-29T10:44:25.132Z"
    },
    {
        "id": "Zgs-1UPF1V6qUepylmX-v",
        "fullName": "Manuel Schinner",
        "email": "Amanda.Willms@hotmail.com",
        "mobile": "+14058795234",
        "gender": "Male to female transsexual woman",
        "address": "1359 McCullough Oval Suite 388",
        "city": "Lake Filiberto",
        "state": "New Hampshire",
        "country": "Macao",
        "pincode": "95101-6245",
        "createAt": "2026-03-02T05:12:54.540Z"
    },
    {
        "id": "ja_p0Kzsvm1B896ebuMyW",
        "fullName": "Kurt Adams",
        "email": "Arvel25@yahoo.com",
        "mobile": "+17523661210",
        "gender": "F2M",
        "address": "55576 Keeling Forge Suite 987",
        "city": "Port Jayson",
        "state": "Washington",
        "country": "Jordan",
        "pincode": "13882",
        "createAt": "2025-06-20T02:35:09.863Z"
    },
    {
        "id": "UPDD0Y3IF5y66UK9zYAYp",
        "fullName": "Brendan Koch",
        "email": "Genesis.Mertz@yahoo.com",
        "mobile": "+13332440250",
        "gender": "Transsexual",
        "address": "93891 Zemlak Street Suite 497",
        "city": "Sincereshire",
        "state": "Louisiana",
        "country": "Syrian Arab Republic",
        "pincode": "78759",
        "createAt": "2025-07-06T23:30:03.488Z"
    },
    {
        "id": "2fZ4Jp4hy7_UbX6eV6rHf",
        "fullName": "Stewart Carter",
        "email": "Carey35@hotmail.com",
        "mobile": "+12975959917",
        "gender": "Woman",
        "address": "2557 Lamar Cliffs Apt. 862",
        "city": "Nikitacester",
        "state": "Wisconsin",
        "country": "Japan",
        "pincode": "11149",
        "createAt": "2025-09-16T21:51:25.778Z"
    },
    {
        "id": "qgGcMwwtALixK1OuU_oVa",
        "fullName": "Harold Friesen",
        "email": "Remington.Dooley10@hotmail.com",
        "mobile": "+16008212550",
        "gender": "Genderflux",
        "address": "1053 Garden Close Apt. 715",
        "city": "Hammescester",
        "state": "Oregon",
        "country": "Chad",
        "pincode": "41134-0373",
        "createAt": "2026-06-11T09:17:26.066Z"
    },
    {
        "id": "bK31A17EI8S2bTQ-IHsWD",
        "fullName": "Jo Hirthe",
        "email": "Michael16@yahoo.com",
        "mobile": "+17712072791",
        "gender": "Neither",
        "address": "9702 Claremont Road Suite 457",
        "city": "New Stephanieburgh",
        "state": "Wisconsin",
        "country": "Iceland",
        "pincode": "89715",
        "createAt": "2026-03-30T07:26:34.880Z"
    },
    {
        "id": "XpzCJ13tcni-L3R65qI2N",
        "fullName": "Regina Durgan-Hirthe Jr.",
        "email": "Marty_Donnelly44@hotmail.com",
        "mobile": "+13527361660",
        "gender": "Transgender female",
        "address": "8381 Morissette Run Apt. 809",
        "city": "Randyport",
        "state": "South Dakota",
        "country": "Norfolk Island",
        "pincode": "01443-2762",
        "createAt": "2025-12-25T17:34:03.579Z"
    },
    {
        "id": "X6DM1fm2-g2mW-Qvt5-cE",
        "fullName": "Billie Runolfsson",
        "email": "Newell77@yahoo.com",
        "mobile": "+19413733821",
        "gender": "Female to male",
        "address": "32532 Franecki Extensions Apt. 973",
        "city": "Fort Conner",
        "state": "Kentucky",
        "country": "Bulgaria",
        "pincode": "45941",
        "createAt": "2026-06-25T23:40:24.529Z"
    },
    {
        "id": "KaAktfz8ek3JU1ZJgOeIl",
        "fullName": "Rebecca Ledner",
        "email": "Declan_Hand@hotmail.com",
        "mobile": "+19822531919",
        "gender": "Two-spirit",
        "address": "3155 Delbert Turnpike Suite 442",
        "city": "Boise City",
        "state": "Maryland",
        "country": "Turkey",
        "pincode": "82800",
        "createAt": "2025-10-03T00:44:50.576Z"
    },
    {
        "id": "vBeqIbVjOhzSqIJuY2fkv",
        "fullName": "Dr. Lyle Boyle",
        "email": "Shaun.Dickinson82@gmail.com",
        "mobile": "+13268136541",
        "gender": "Female to male trans man",
        "address": "1066 S Bridge Street Apt. 656",
        "city": "Salem",
        "state": "North Dakota",
        "country": "Latvia",
        "pincode": "92233-5717",
        "createAt": "2025-02-08T10:26:33.220Z"
    },
    {
        "id": "fNiuIknzfAtnRfeQVAOrW",
        "fullName": "Byron Huels",
        "email": "Bo.Hirthe@hotmail.com",
        "mobile": "+19628101659",
        "gender": "Cisgender male",
        "address": "33116 E 7th Street Suite 453",
        "city": "Port Quentinboro",
        "state": "New Mexico",
        "country": "Saint Lucia",
        "pincode": "88062",
        "createAt": "2025-05-10T01:45:14.539Z"
    },
    {
        "id": "mbZ3IPAUHnYI0_lXdtN2S",
        "fullName": "Leah Breitenberg",
        "email": "Gilda68@hotmail.com",
        "mobile": "+12568761565",
        "gender": "T* woman",
        "address": "60392 Johnson Street Suite 236",
        "city": "Sydneystad",
        "state": "Wyoming",
        "country": "Afghanistan",
        "pincode": "83365-8575",
        "createAt": "2025-04-02T02:11:13.831Z"
    },
    {
        "id": "IiviHCY7jXCNVormBu2PF",
        "fullName": "Erica Pfeffer",
        "email": "Liana.Bergstrom22@yahoo.com",
        "mobile": "+16155177831",
        "gender": "Omnigender",
        "address": "1935 Celia Ville Suite 722",
        "city": "Fort Abraham",
        "state": "Oklahoma",
        "country": "United Kingdom",
        "pincode": "53802",
        "createAt": "2025-10-27T23:21:17.478Z"
    },
    {
        "id": "vES6x9Ed7F3N0E90fs0H7",
        "fullName": "Ken Hoppe",
        "email": "Francesco.Marks12@hotmail.com",
        "mobile": "+19288144090",
        "gender": "Polygender",
        "address": "355 Sherman Locks Apt. 320",
        "city": "North Lucindaburgh",
        "state": "South Carolina",
        "country": "Uganda",
        "pincode": "43528",
        "createAt": "2025-06-24T12:30:34.077Z"
    },
    {
        "id": "-VBvwabbmpb4X0CvD-UQY",
        "fullName": "Juan Pfannerstill",
        "email": "Porter79@yahoo.com",
        "mobile": "+18619108756",
        "gender": "Male to female trans woman",
        "address": "34698 Brook Lane Suite 485",
        "city": "Hortensefurt",
        "state": "Washington",
        "country": "Montenegro",
        "pincode": "21347-4609",
        "createAt": "2026-03-24T17:26:01.450Z"
    },
    {
        "id": "V4IHP-bqhfJxVtXv8xX00",
        "fullName": "Carrie Sanford",
        "email": "Green.Bernier6@hotmail.com",
        "mobile": "+13804114491",
        "gender": "Intersex person",
        "address": "735 Union Street Apt. 312",
        "city": "Fort Esperanza",
        "state": "Missouri",
        "country": "Cook Islands",
        "pincode": "54565",
        "createAt": "2025-06-10T09:10:11.521Z"
    }
]   


  const columns = [
    {header: 'ID', dataKey: 'id'},
    {header: 'Fullname', dataKey: 'fullname'},
    {header: 'Email', dataKey: 'email'},
    {header: 'Mobile', dataKey: 'mobile'},
    {header: 'Gender', dataKey: 'gender'},
    {header: 'Country', dataKey: 'country'}
  ]

  const exportToPdf = ()=>{
    const Pdf = new jsPDF()
    autoTable(Pdf, {
      columns,
      body: data,
      theme: "grid",
      style: {fontSize: 10},
      headStyles: {fillColor: [59, 130, 246]}
    })

    Pdf.save("document.pdf")
  }

  return (
    <div className='bg-gray-200 min-h-screen py-12'>
      <div className='w-9/12 mx-auto p-12 bg-white rounded-xl'>
        <div className='flex justify-between items-center'>
          <h1 className='text-4xl font-bold'>Export to PDF</h1>
          <button onClick={exportToPdf} className='bg-violet-600 text-white px-6 py-2.5 rounded-lg hover:scale-120 duration-300'>Export</button>
        </div>
        <div className='overflow-x-auto'>
          <table className='table-auto min-w-max mt-10'>
            <thead>
              <tr className='text-left bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 text-white'>
                <th className='pl-4 py-3'>ID</th>
                <th>Fullname</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Gender</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Country</th>
                <th>Pincode</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {
                data.map((item, index)=>(
                  <tr className='border-b border-b-gray-200 text-neutral-600' key={index}>
                    <td className='pl-4 py-3'>{item.id}</td>
                    <td>{item.fullname}</td>
                    <td>{item.email}</td>
                    <td>{item.mobile}</td>
                    <td>{item.gender}</td>
                    <td>{item.address}</td>
                    <td>{item.city}</td>
                    <td>{item.state}</td>
                    <td>{item.country}</td>
                    <td>{item.pincode}</td>
                    <td style={{width: 300}}>{moment(item.createdAt).format('DD MMM YYYY, hh:mm A')}</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default App
