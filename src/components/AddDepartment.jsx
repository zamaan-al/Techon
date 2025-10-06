import React, { useState } from 'react';
;
import toast from 'react-hot-toast';

const AddDepartment = () => {
  const [formData, setFormData] = useState({
    dept_name: '',
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const token = localStorage.getItem('token'); // Or wherever your token is stored
    const response = await fetch(
      'https://employee-react.onrender.com/emp/add-department',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData), // <-- stringify the form data
      }
    );

    const data = await response.json();

    if (response.ok) {
      toast.success('Department added successfully!');
      setFormData({ dept_name: '', description: '' }); // Reset form
    } else {
      toast.error(data.message || 'Failed to add department');
    }
  } catch (error) {
    console.error(error);
    toast.error('Something went wrong!');
  }
};

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
      <h2 className="text-xl font-bold mb-4">Add Department</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Department Name</label>
          <input
            type="text"
            name="dept_name"
            value={formData.dept_name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded-md"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded-md"
            rows="4"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add Department
        </button>
      </form>
    </div>
  );
};

export default AddDepartment;
