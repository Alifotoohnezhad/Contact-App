import { useState } from "react";
import ContactList from "./ContactList";
import inputs from "../constants/inputs";
import { v4 } from 'uuid';

import styles from "./Contact.module.css"

function Contact() {
  const [alert, setAlert] = useState("");
  const [contacts, setContacts] = useState([]);
  const [contact, setContact] = useState({
    id:"",
    name: "",
    lastname: "",
    email: "",
    phone: "",
  });

  const changeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setContact((contact) => ({ ...contact, [name]: value }));
  };
  const deleteHandler = (id) => {
    const newContacts = contacts.filter((contact) => contact.id !== id)
    setContacts(newContacts);
  }
  const addHandler = () => {
    if (!contact.name || !contact.lastname || !contact.email || !contact.phone) {
      setAlert("Please enter valid data!");
      return;
    }

    setAlert("");
    const newContact = {...contact , id : v4()}
    setContacts((contacts) => ([ ...contacts, newContact ]));
    setContact({
      name: "",
      lastname: "",
      email: "",
      phone: "",
    });
    console.log(contacts);
  };
  return (
    <div className={styles.contaner}>
      <div className={styles.form}>
        {
        inputs.map((input , index) => (
          <input key={index} type={input.type} name={input.name} placeholder={input.placeholder} onChange={changeHandler} value={contact[input.name]} />
        ))
        }
        
        <button onClick={addHandler}>Add conatct</button>
      </div>
      <div className={styles.alert}>{alert && <p>{alert}</p>}</div>
      <ContactList contacts={contacts} deleteHandler={deleteHandler} />
    </div>
  );
}

export default Contact;