import React, { useState, useId } from "react";
import './App.css';

const EditModal = ({ contact, onSave, onCancel }) => {
  const [formData, setFormData] = useState(contact);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex justify-center items-center p-4 z-50">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Edit Contact</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {["name", "phone", "email"].map((field) => (
            <div key={field}>
              <label
                htmlFor={field}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                {field === "name"
                  ? "Full Name"
                  : field === "phone"
                  ? "Phone Number"
                  : "Email Address"}
              </label>
              <input
                type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                id={field}
                name={field}
                required
                value={formData[field]}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 bg-gray-200 text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-colors"
              />
            </div>
          ))}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onCancel}
              className="py-2 px-4 rounded-lg bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors shadow-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors shadow-lg"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const DeleteModal = ({ contact, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex justify-center items-center p-4 z-50">
    <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-sm text-center space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Confirm Deletion</h2>
      <p className="text-gray-700">
        Are you sure you want to delete{" "}
        <span className="font-semibold text-gray-800">{contact.name}</span>?
      </p>
      <div className="flex justify-center gap-4 mt-4">
        <button
          onClick={onCancel}
          className="py-2 px-4 rounded-lg bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors shadow-lg"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="py-2 px-4 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-500 transition-colors shadow-lg"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);

const App = () => {
  const [contacts, setContacts] = useState([
    { id: "contact-001", name: "Priya Rajan", phone: "9840123456", email: "priya.rajan@example.com" },
    { id: "contact-002", name: "Karthik Subramanian", phone: "9962567890", email: "karthik.s@example.com" },
    { id: "contact-003", name: "Nithya Senthil", phone: "9444111222", email: "nithya.s@example.com" },
    { id: "contact-004", name: "Arun Kumar", phone: "9003044555", email: "arun.kumar@example.com" },
    { id: "contact-005", name: "Shanthi Devi", phone: "8754678901", email: "shanthi.devi@example.com" },
  ]);

  const [editingContact, setEditingContact] = useState(null);
  const [contactToDelete, setContactToDelete] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const uniqueId = useId();

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newContact = {
      id: `contact-${uniqueId}-${Date.now()}`,
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
    };
    setContacts([...contacts, newContact]);
    e.target.reset();
  };

  const handleSaveEdit = (updatedContact) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === updatedContact.id ? updatedContact : c))
    );
    setIsEditModalOpen(false);
    setEditingContact(null);
  };

  const filteredContacts = contacts.filter(({ name, email, phone }) =>
    [name, email, phone].some((field) =>
      field.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen w-screen bg-gray-100 p-4 sm:p-8 lg:p-12 font-poppins">
      <header className="text-center mb-8">
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-2 text-gray-900">My Contact Book</h1>
        <p className="text-lg text-gray-700">Your digital address book for managing contacts.</p>
      </header>

      <section className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-300 mb-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Add New Contact</h2>
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["name", "phone"].map((field) => (
              <div key={field}>
                <label htmlFor={field} className="block text-sm font-medium text-gray-700 mb-1">
                  {field === "name" ? "Full Name" : "Phone Number"}
                </label>
                <input
                  type={field === "phone" ? "tel" : "text"}
                  id={field}
                  name={field}
                  required
                  className="w-full px-4 py-2 border border-gray-300 bg-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-colors"
                />
              </div>
            ))}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-2 border border-gray-300 bg-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 rounded-lg bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors shadow-lg"
          >
            Add Contact
          </button>
        </form>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-300">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Contact List</h2>
        <input
          type="text"
          placeholder="Search by name, phone, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full mb-6 px-4 py-2 border border-gray-300 bg-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-colors"
        />

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto rounded-lg">
          <table className="w-full bg-white border border-gray-400">
            <thead>
              <tr className="bg-gray-300 text-gray-800 uppercase text-sm">
                {["Full Name", "Phone", "Email", "Actions"].map((head, i) => (
                  <th
                    key={i}
                    className={`py-3 px-6 text-left ${
                      i < 3 ? "border-r border-gray-400" : ""
                    }`}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-gray-800 text-sm">
              {filteredContacts.length > 0 ? (
                filteredContacts.map((contact) => (
                  <tr key={contact.id} className="border-t border-gray-400 hover:bg-gray-200">
                    <td className="py-3 px-6 border-r border-gray-400">{contact.name}</td>
                    <td className="py-3 px-6 border-r border-gray-400">{contact.phone}</td>
                    <td className="py-3 px-6 border-r border-gray-400">{contact.email}</td>
                    <td className="py-3 px-6 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => {
                            setEditingContact(contact);
                            setIsEditModalOpen(true);
                          }}
                          className="bg-gray-800 text-white p-2 rounded-lg text-xs font-semibold hover:bg-gray-700 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setContactToDelete(contact);
                            setIsDeleteModalOpen(true);
                          }}
                          className="bg-red-600 text-white p-2 rounded-lg text-xs font-semibold hover:bg-red-500 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-10 text-gray-600">
                    No contacts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Layout */}
        <div className="md:hidden space-y-4">
          {filteredContacts.length > 0 ? (
            filteredContacts.map((contact) => (
              <div key={contact.id} className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                <p className="font-bold text-gray-900">{contact.name}</p>
                <p className="text-gray-700 text-sm">{contact.phone}</p>
                <p className="text-gray-700 text-sm mb-2">{contact.email}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingContact(contact);
                      setIsEditModalOpen(true);
                    }}
                    className="flex-1 bg-gray-800 text-white py-1 px-2 rounded-lg text-xs hover:bg-gray-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      setContactToDelete(contact);
                      setIsDeleteModalOpen(true);
                    }}
                    className="flex-1 bg-red-600 text-white py-1 px-2 rounded-lg text-xs hover:bg-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-6 text-gray-600">No contacts found.</p>
          )}
        </div>
      </section>

      {isEditModalOpen && editingContact && (
        <EditModal contact={editingContact} onSave={handleSaveEdit} onCancel={() => setIsEditModalOpen(false)} />
      )}
      {isDeleteModalOpen && contactToDelete && (
        <DeleteModal
          contact={contactToDelete}
          onConfirm={() => {
            setContacts((prev) => prev.filter((c) => c.id !== contactToDelete.id));
            setIsDeleteModalOpen(false);
            setContactToDelete(null);
          }}
          onCancel={() => setIsDeleteModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
