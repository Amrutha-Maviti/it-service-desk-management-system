import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:8080/api/tickets';

const emptyTicket = {
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Open',
    assignedTo: '',
    reportedBy: ''
};

function App() {
    const [tickets, setTickets] = useState([]);
    const [form, setForm] = useState(emptyTicket);
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [error, setError] = useState('');

    const loadTickets = async () => {
        try {
            const response = await axios.get(API);
            setTickets(response.data);
            setError('');
        } catch {
            setError('Unable to connect to the backend.');
        }
    };

    useEffect(() => {
        loadTickets();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId !== null) {
                await axios.put(`${API}/${editId}`, form);
            } else {
                await axios.post(API, form);
            }

            setForm(emptyTicket);
            setEditId(null);
            loadTickets();
        } catch {
            setError('Unable to save ticket.');
        }
    };

    const editTicket = (ticket) => {
        setForm(ticket);
        setEditId(ticket.id);
    };

    const deleteTicket = async (id) => {
        if (!window.confirm('Delete this ticket?')) return;

        try {
            await axios.delete(`${API}/${id}`);
            loadTickets();
        } catch {
            setError('Unable to delete ticket.');
        }
    };

    const filteredTickets = tickets.filter(ticket =>
        ticket.title.toLowerCase().includes(search.toLowerCase()) &&
        (filter === 'All' || ticket.status === filter)
    );

    return (
        <div className="container">
            <header>
                <h1>IT Service Desk</h1>
                <p>Ticket and Incident Management System</p>
            </header>

            {error && <p className="error">{error}</p>}

            <div className="dashboard">
                <div className="card">
                    <h3>Total Tickets</h3>
                    <h2>{tickets.length}</h2>
                </div>

                <div className="card">
                    <h3>Open Tickets</h3>
                    <h2>{tickets.filter(t => t.status === 'Open').length}</h2>
                </div>

                <div className="card">
                    <h3>In Progress</h3>
                    <h2>{tickets.filter(t => t.status === 'In Progress').length}</h2>
                </div>

                <div className="card">
                    <h3>Resolved</h3>
                    <h2>{tickets.filter(t => t.status === 'Resolved').length}</h2>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <h2>{editId !== null ? 'Update Ticket' : 'Create Ticket'}</h2>

                <input
                    name="title"
                    placeholder="Ticket Title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Issue Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                <input
                    name="reportedBy"
                    placeholder="Reported By"
                    value={form.reportedBy || ''}
                    onChange={handleChange}
                />

                <input
                    name="assignedTo"
                    placeholder="Assigned Engineer"
                    value={form.assignedTo || ''}
                    onChange={handleChange}
                />

                <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                </select>

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    disabled={editId === null}
                >
                    <option>Open</option>
                    <option>Assigned</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                </select>

                <button type="submit">
                    {editId !== null ? 'Update Ticket' : 'Create Ticket'}
                </button>

                {editId !== null && (
                    <button type="button" onClick={() => {
                        setEditId(null);
                        setForm(emptyTicket);
                    }}>
                        Cancel
                    </button>
                )}
            </form>

            <h2>Ticket Management</h2>

            <div className="filters">
                <input
                    placeholder="Search tickets..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                >
                    <option>All</option>
                    <option>Open</option>
                    <option>Assigned</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                </select>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Assigned To</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredTickets.map(ticket => (
                        <tr key={ticket.id}>
                            <td>{ticket.id}</td>
                            <td>{ticket.title}</td>
                            <td>{ticket.priority}</td>
                            <td>{ticket.status}</td>
                            <td>{ticket.assignedTo}</td>
                            <td>
                                <button onClick={() => editTicket(ticket)}>
                                    Edit
                                </button>
                                <button onClick={() => deleteTicket(ticket.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;