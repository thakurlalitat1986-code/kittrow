import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './userlist.css';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editUser, setEditUser] = useState(null);
    const [updatedUserData, setUpdatedUserData] = useState({ name: '', email: '' });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get('https://sofineer.com/kttoapi/api/admin/userlist', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            setUsers(response.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateUser = async (id) => {
        try {
            const response = await axios.put(`https://sofineer.com/kttoapi/api/admin/userlist/${id}`, updatedUserData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            setUsers(users.map(user => (user.id === id ? response.data : user)));
            setEditUser(null);
            setUpdatedUserData({ name: '', email: '' });
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteUser = async (id) => {
        try {
            await axios.delete(`https://sofineer.com/kttoapi/api/admin/userlist/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            setUsers(users.filter(user => user.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    const startEditing = (user) => {
        setEditUser(user);
        setUpdatedUserData({ name: user.name, email: user.email });
    };

    if (loading) return <div className="alert alert-info">Loading...</div>;
    if (error) return <div className="alert alert-danger">Error: {error}</div>;

    return (
        <div className="container my-0 user-sec">
            <h1 className="text-white main-title pb-3">User List Page</h1>
            <table className="table table-bordered">
                <thead className="thead-light">
                    <tr className="main">
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <button className="btn btn-warning" onClick={() => startEditing(user)}>Edit</button>
                                <button className="btn btn-danger ml-2" onClick={() => handleDeleteUser(user.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Modal for Editing User */}
            <div className={`modal ${editUser ? 'show' : ''}`} style={{ display: editUser ? 'block' : 'none' }} aria-hidden={!editUser}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Edit User</h5>
                            <button type="button" className="close" onClick={() => setEditUser(null)}>
                                <span>&times;</span>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Name"
                                    value={updatedUserData.name}
                                    onChange={e => setUpdatedUserData({ ...updatedUserData, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Email"
                                    value={updatedUserData.email}
                                    onChange={e => setUpdatedUserData({ ...updatedUserData, email: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-primary" onClick={() => handleUpdateUser(editUser.id)}>Update</button>
                            <button className="btn btn-secondary" onClick={() => setEditUser(null)}>Cancel</button>
                        </div>
                    </div>
                </div>
            </div>
            {editUser && <div className="modal-backdrop fade show"></div>}
        </div>
    );
};

export default UserList;
