import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';

function TableForVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vehicleId, setVehicleId] = useState(null);
  const [vehicleName, setVehicleName] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Fetch all vehicles
  const fetchVehicles = () => {
    setLoading(true);
    fetch('http://localhost:9222/vehicles/get-all-for-table')
      .then((response) => response.json())
      .then((data) => {
        setVehicles(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  // Handle form submit (Add or Update)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!vehicleName.trim() || !vehicleModel.trim()) {
      alert('⚠️ Please enter both vehicle name and model.');
      return;
    }

    const vehicleData = {
      vehicleId: vehicleId,
      vehicleName: vehicleName,
      vehicleModel: vehicleModel,
    };

    const url = isEditing
      ? `http://localhost:9222/vehicles/update/${vehicleId}`
      : 'http://localhost:9222/vehicles/add';
    const method = isEditing ? 'PUT' : 'POST';

    fetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(vehicleData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to save vehicle');
        }
        return response.json();
      })
      .then(() => {
        alert(isEditing ? '✅ Vehicle updated successfully!' : '✅ Vehicle added successfully!');
        setVehicleId(null);
        setVehicleName('');
        setVehicleModel('');
        setIsEditing(false);
        fetchVehicles();
      })
      .catch((error) => {
        console.error('Error saving vehicle:', error);
        alert('❌ Error saving vehicle!');
      });
  };

  // Handle edit click
  const handleEdit = (vehicle) => {
    setVehicleId(vehicle.vehicleId);
    setVehicleName(vehicle.vehicleName);
    setVehicleModel(vehicle.vehicleModel);
    setIsEditing(true);
  };

  // Handle delete click
  const handleDelete = (id) => {
    if (!window.confirm('🗑️ Are you sure you want to delete this vehicle?')) {
      return;
    }

    fetch(`http://localhost:9222/vehicles/delete/${id}`, {
      method: 'PUT',
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to delete vehicle');
        }
        alert('✅ Vehicle deleted successfully!');
        fetchVehicles();
      })
      .catch((error) => {
        console.error('Error deleting vehicle:', error);
        alert('❌ Error deleting vehicle!');
      });
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Vehicle Table</h1>

      {/* Vehicle Add/Update Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          marginBottom: '20px',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '8px',
          width: '450px',
        }}
      >
        <h3>{isEditing ? 'Update Vehicle' : 'Add New Vehicle'}</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>Vehicle Name: </label>
          <input
            type="text"
            value={vehicleName}
            onChange={(e) => setVehicleName(e.target.value)}
            placeholder="Enter vehicle name"
            style={{ width: '80%', padding: '6px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Vehicle Model: </label>
          <input
            type="text"
            value={vehicleModel}
            onChange={(e) => setVehicleModel(e.target.value)}
            placeholder="Enter vehicle model"
            style={{ width: '80%', padding: '6px' }}
          />
        </div>
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          {isEditing ? '✏️ Update Vehicle' : '➕ Add Vehicle'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={() => {
              setVehicleId(null);
              setVehicleName('');
              setVehicleModel('');
              setIsEditing(false);
            }}
            style={{
              padding: '8px 16px',
              marginLeft: '10px',
              backgroundColor: '#ccc',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Table Display */}
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Model</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((vehicle) => (
            <tr key={vehicle.vehicleId}>
              <td>{vehicle.vehicleId}</td>
              <td>{vehicle.vehicleName}</td>
              <td>{vehicle.vehicleModel}</td>
              <td>{vehicle.vehicleStatus ? 'Active' : 'Inactive'}</td>
              <td>
                <button
                  onClick={() => handleEdit(vehicle)}
                  style={{ cursor: 'pointer', marginRight: '10px' }}
                >
                  ✏️ Update
                </button>
                <button
                  onClick={() => handleDelete(vehicle.vehicleId)}
                  style={{ cursor: 'pointer', backgroundColor: '#ff6961', color: 'white' }}
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableForVehicles;
