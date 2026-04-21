import React, { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  // ➕ Add Contact
  const addContact = (contact) => {
    setContacts([...contacts, contact]);
  };

  // ❌ Delete Contact
  const deleteContact = (index) => {
    const newContacts = contacts.filter((_, i) => i !== index);
    setContacts(newContacts);
  };

  // 🔍 Search Filter
  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Contact Manager</h1>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search Contact"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {/* ➕ Add Contact */}
      <ContactForm addContact={addContact} />

      <br />

      {/* 📋 Contact List */}
      <ContactList
        contacts={filteredContacts}
        deleteContact={deleteContact}
      />
    </div>
  );
}

export default App;