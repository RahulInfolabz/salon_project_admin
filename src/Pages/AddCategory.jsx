import React, { useState } from 'react'
import Header from '../Common/Header'
import Aside from '../Common/Aside'
import { Link, useNavigate } from 'react-router-dom'
import api from '../Utils/AxiosConfig'

function AddCategory() {
    return (
        <div>
            <div className="wrapper">
                <Header />
                <Aside />
                <AddCategoryForm />
            </div>

        </div>
    )
}

function AddCategoryForm() {

    let [category, setCategory] = useState({
        category_name: "",
        category_description: "",
        category_image: null
    })

    let navigate = useNavigate();

    let handelInputChange = (e) => {
        setCategory((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    let handelCategoryImage = (e) => {
        setCategory((prev) => ({
            ...prev,
            category_image: e.target.files[0]
        }))
    }

    async function handelSubmuit(e) {
        e.preventDefault();

        try {
            let formdata = new FormData();
            formdata.append("category_name", category.category_name)
            formdata.append("category_description", category.category_description)
            formdata.append("category_image", category.category_image)
            formdata.append("role", "Admin")

            let response = await api.post("/admin/addCategory", formdata, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })

            if (response.data.success) {
                setCategory({
                    category_name: "",
                    category_description: "",
                    category_image: null
                })

                alert(response.data.message);
                navigate("/categories");
            }
        } catch (e) {
            setCategory({
                category_name: "",
                category_description: "",
                category_image: null
            })

            alert(e.response.data.message);
        }

    }

    return (
        <>
            <main role="main" className="main-content">
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <h2 className="page-title">Add Category</h2>
                            <div className="card-deck">
                                <div className="card shadow mb-4">
                                    <div className="card-header">
                                        <strong className="card-title">Category form</strong>
                                    </div>
                                    <div className="card-body">
                                        <form onSubmit={handelSubmuit}>
                                            <div className="form-group row">
                                                <label htmlFor="inputEmail3" className="col-sm-3 col-form-label">Category Name</label>
                                                <div className="col-sm-9">
                                                    <input type="text" name='category_name' onChange={handelInputChange} value={category.category_name} className="form-control" id="inputEmail3" placeholder="Name" />
                                                </div>
                                            </div>

                                            <div className="form-group row">
                                                <label htmlFor="inputPassword3" className="col-sm-3 col-form-label">Category Image</label>
                                                <div className="col-sm-9">
                                                    <input type="file" name='category_image' onChange={handelCategoryImage} className="form-control" id="inputPassword3" />
                                                </div>
                                            </div>

                                            <div className="form-group row">
                                                <label className="col-sm-3" htmlFor="exampleFormControlTextarea1">Category Description</label>
                                                <div className="col-sm-9">
                                                    <textarea className="form-control" onChange={handelInputChange} value={category.category_description} name='category_description' placeholder='Description' id="exampleFormControlTextarea1" rows={2} defaultValue={""} />
                                                </div>
                                            </div>
                                            <div className="form-group mb-2">
                                                <button type="submit" className="btn btn-primary">Submit</button>
                                                <Link to="/categories" className="btn btn-primary" style={{ marginLeft: "30px" }}>Go Back?</Link>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div> {/* / .card-desk*/}
                        </div> {/* .col-12 */}
                    </div> {/* .row */}
                </div> {/* .container-fluid */}
            </main> {/* main */}
        </>
    )
}
export default AddCategory
