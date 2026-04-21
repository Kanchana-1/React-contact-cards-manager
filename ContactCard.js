import React from "react";

function ContactCard({ contact, deleteContact, index }) {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h3>{contact.name}</h3>
      <p>{contact.email}</p>

      <button onClick={() => deleteContact(index)}>
        Delete
      </button>
    </div>
  );
}

export default ContactCard;