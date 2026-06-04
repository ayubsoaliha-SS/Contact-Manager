import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Context } from '../../context';
import TextInputGroup from '../layout/TextInputGroup';

import axios from 'axios';

const styles = {
  card: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#bc1e1e',
    borderRadius: '15px',
    boxShadow: '0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23)',
    border: 'none',
    transition: 'transform 0.3s ease'
  },
  header: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    padding: '20px'
  },
  label: {
    color: '#e0e0e0',
    fontWeight: '500'
  }
};


const EditContact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { id } = useParams();
  const { dispatch } = useContext(Context);

  useEffect(() => {
    const fetchContact = async () => {
      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );
      const contact = res.data;
      setName(contact.name);
      setEmail(contact.email);
      setPhone(contact.phone);
    };
    fetchContact();
  }, [id]);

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

    const updContact = { name, email, phone };

    const res = await axios.put(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      updContact
    );
    dispatch({ type: 'UPDATE_CONTACT', payload: res.data });

    // Clear State
    setName('');
    setEmail('');
    setPhone('');
    setErrors({});

    navigate('/');
  };

  return (
    <div className="card mb-3">
      <div className="card-header">Edit Contact</div>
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
                    value="Update Contact"
                    className="btn btn-light btn-block"
                  />
                </form>
              </div>
            </div>
  );
};

export default EditContact;
