import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Aside from '../Common/Aside'
import axios from 'axios';
import CheckToken from '../Utils/CheckToken';
import api from '../Utils/AxiosConfig';

function Users() {
    return (
        <div>
            <div className="wrapper">
                <Header />
                <Aside />
                <UsersContent />
            </div>
        </div>
    )
}

function UsersContent() {

    let [users, setUsers] = useState([]);
    let [error, setError] = useState("");
    let [loading, setLoading] = useState(true);


    async function FetchUsers() {
        try {
            let response = await api.get("/admin/users");
            console.log(response.data);

            if (response.data.data) {
                setUsers(response.data.data);
            }

        } catch (e) {
            setError(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        FetchUsers();
    }, [])




    return (
        <>
            <main role="main" className="main-content">
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="row">
                                {/* Small table */}
                                <div className="col-md-12 my-4">
                                    <h2 className="h4 mb-1">Users</h2>
                                    <div className="card shadow">
                                        <div className="card-body">

                                            {/* table */}
                                            <table className="table table-borderless table-hover">
                                                <thead>
                                                    <tr>

                                                        <th>ID</th>
                                                        <th>User</th>
                                                        <th>Company</th>
                                                        <th>Contact</th>
                                                        <th className="w-25">Bio</th>
                                                        <th>Date</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                {
                                                    loading ? 
                                                    <>
                                                        <h3>Loading...</h3>
                                                    </> : <>

                                                        <tbody>
                                                            {users.map((user, index) => {
                                                                return (
                                                                    <>
                                                                        <tr>

                                                                            <td>
                                                                                <div className="avatar avatar-md">
                                                                                    <img src={user.profile_image ? user.profile_image : "./assets/avatars/face-3.jpg"} alt="..." className="avatar-img rounded-circle" />
                                                                                </div>
                                                                            </td>
                                                                            <td>
                                                                                <p className="mb-0 text-muted"><strong>{user.full_name}</strong></p>
                                                                            </td>
                                                                            <td>
                                                                                <p className="mb-0 text-muted">{user.email}</p>
                                                                            </td>
                                                                            <td>
                                                                                <p className="mb-0 text-muted"><a href="#" className="text-muted">{user.mobile_no}</a></p>
                                                                            </td>
                                                                            <td className="w-25"><small className="text-muted">{user.city}</small></td>
                                                                            <td className="text-muted">{user.status}</td>
                                                                            <td><button className="btn btn-sm dropdown-toggle more-horizontal" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                                                <span className="text-muted sr-only">Action</span>
                                                                            </button>
                                                                                <div className="dropdown-menu dropdown-menu-right">
                                                                                    <a className="dropdown-item" href="#">Edit</a>
                                                                                    <a className="dropdown-item" href="#">Remove</a>
                                                                                </div>
                                                                            </td>
                                                                        </tr>
                                                                    </>
                                                                )
                                                            })}
                                                        </tbody>
                                                    </>
                                                }
                                            </table>
                                        </div>
                                    </div>
                                </div> {/* customized table */}
                            </div> {/* end section */}
                        </div> {/* .col-12 */}
                    </div> {/* .row */}
                </div> {/* .container-fluid */}

            </main> {/* main */}

        </>
    )
}

export default Users
