import React from "react";

function ContactList({ contacts, deleteContact }) {
  return (
    <div>
      {contacts.length === 0 ? (
        <p>No contacts found</p>
      ) : (
        contacts.map((contact, index) => (
          <div
            key={index}
            style={{
              border: "1px solid gray",
              margin: "10px",
              padding: "10px",
              borderRadius: "5px"
            }}
          >
            <p><b>Name:</b> {contact.name}</p>
            <p><b>Email:</b> {contact.email}</p>

            {/* ✅ DELETE BUTTON */}
            <button
              onClick={() => deleteContact(index)}
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ContactList;