import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Context } from '../../context';
import TextInputGroup from '../layout/TextInputGroup';
import axios from 'axios';

const AddContact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { dispatch } = useContext(Context);

  const onSubmit = async (e) => {
    e.preventDefault();

    // Check For Errors
    if (name === '') {
      setErrors({ name: 'Name is required' });
      return;
    }
    if (email === '') {
      setErrors({ email: 'Email is required' });
      return;
    }
    if (phone === '') {
      setErrors({ phone: 'Phone is required' });
      return;
    }

    const newContact = { name, email, phone };
    const res = await axios.post(
      'https://jsonplaceholder.typicode.com/users',
      newContact
    );

    dispatch({ type: 'ADD_CONTACT', payload: res.data });

    // Clear State
    setName('');
    setEmail('');
    setPhone('');
    setErrors({});

    navigate('/');
  };

  return (
    <div className="card mb-3">
      <div className="card-header">Add Contact</div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
                  <TextInputGroup
                    label="Name"
                    name="name"
                    placeholder="Enter Name"
                    value={name}
            onChange={(e) => setName(e.target.value)}
                    error={errors.name}
                  />
                  <TextInputGroup
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="Enter Email"
                    value={email}
            onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                  />

                  <TextInputGroup
                    label="Phone"
                    name="phone"
                    placeholder="Enter Phone"
                    value={phone}
            onChange={(e) => setPhone(e.target.value)}
                    error={errors.phone}
                  />
                  <input
                    type="submit"
                    value="Add Contact"
                    className="btn btn-light btn-block"
                  />
                </form>
              </div>
            </div>
  );
};

export default AddContact;
