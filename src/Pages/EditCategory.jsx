import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Aside from '../Common/Aside'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import api from '../Utils/AxiosConfig'

function EditCategory() {
    return (
        <div>
            <div className="wrapper">
                <Header />
                <Aside />
                <EditCategoryForm />
            </div>

        </div>
    )
}

function EditCategoryForm() {

    let { id } = useParams();
    let location = useLocation();

    let navigate = useNavigate();
    let [category, setCategory] = useState({
        id: "",
        category_name: "",
        category_description: "",
        category_image: null
    });

    let [existingImage, setExistingImage] = useState("");


    useEffect(() => {
        let category = location.state;
        console.log(category);

        setCategory(
            {
                id: category._id,
                category_name: category.category_name,
                category_description: category.category_description
            }
        )

        setExistingImage(category.category_image);

    }, [])


    let handelInputChange = (e) => {
        setCategory((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }


    let handelFileChange = (e) => {
        setCategory((prev) => ({
            ...prev,
            category_image: e.target.files[0]
        }))
    }

    console.log(category);




    async function handelSubmuit(e) {
        e.preventDefault();

        try {
            let formdata = new FormData();
            formdata.append("id", category.id)
            formdata.append("category_name", category.category_name)
            formdata.append("category_description", category.category_description)
            formdata.append("category_image", category.category_image)

            let response = await api.post("/admin/updateCategory", formdata, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })

            if (response.data.success) {
                setCategory({
                    id: "",
                    category_name: "",
                    category_description: "",
                    category_image: null
                })

                alert(response.data.message);
                navigate("/categories");
            }
        } catch (e) {
            setCategory({
                id: "",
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
                            <h2 className="page-title">Edit Category</h2>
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
                                                    <input type="text" name='category_name' className="form-control" value={category.category_name} onChange={handelInputChange} id="inputEmail3" placeholder="Name" />
                                                </div>
                                            </div>


                                            <div className="form-group row">
                                                <label className="col-sm-3" htmlFor="exampleFormControlTextarea1">Category Description</label>
                                                <div className="col-sm-9">
                                                    <textarea className="form-control" name='category_description' value={category.category_description} onChange={handelInputChange} placeholder='Description' id="exampleFormControlTextarea1" rows={2} defaultValue={""} />
                                                </div>
                                            </div>

                                            <div className="form-group row">
                                                <label htmlFor="inputPassword3" className="col-sm-3 col-form-label">Category Image</label>
                                                <div className="col-sm-9">
                                                    <input type="file" name='category_image' onChange={handelFileChange} className="form-control" id="inputPassword3" />
                                                    <img src={existingImage ? existingImage : "../assets/avatars/face-4.jpg"} alt="" />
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
export default EditCategory
