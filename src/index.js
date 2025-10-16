import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import TableForVehicles from './vehicletable';

// function App() {
//   const [vehicles, setVehicles] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch data from API
//   useEffect(() => {
//     fetch('http://localhost:9222/vehicles/get-all-for-table') // replace with your backend URL if different
//       .then((response) => response.json())
//       .then((data) => {
//         setVehicles(data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error('Error fetching data:', error);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div style={{ padding: '20px' }}>
//       <h1>Vehicle Table</h1>
//       <table border="1" cellPadding="10" cellSpacing="0">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Model</th>
//             <th>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {vehicles.map((vehicle) => (
//             <tr key={vehicle.vehicleId}>
//               <td>{vehicle.vehicleId}</td>
//               <td>{vehicle.vehicleName}</td>
//               <td>{vehicle.vehicleModel}</td>
//               <td>{vehicle.vehicleStatus ? 'Active' : 'Inactive'}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <TableForVehicles/>
  </React.StrictMode>
);
