import React, { useReducer, useEffect } from 'react';
import axios from 'axios';

export const Context = React.createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case 'DELETE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => contact.id !== action.payload
        ),
      };
    case 'ADD_CONTACT':
      return {
        ...state,
        contacts: [action.payload, ...state.contacts],
      };

    case 'UPDATE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id
            ? (contact = action.payload)
            : contact
        ),
      };
    case 'SET_CONTACTS':
      return {
        ...state,
        contacts: action.payload,
      };

    default:
      return state;
  }
};

export const Provider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, { contacts: [] });

  useEffect(() => {
    const fetchContacts = async () => {
      const res = await axios.get('https://jsonplaceholder.typicode.com/users');
      dispatch({ type: 'SET_CONTACTS', payload: res.data });
    };
    fetchContacts();
  }, []);

  return (
    <Context.Provider value={{ ...state, dispatch }}>
      {children}
    </Context.Provider>
  );
};

export const Consumer = Context.Consumer;
