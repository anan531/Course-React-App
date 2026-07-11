import React from 'react'
import Navigation from './Navigation'

const AddCourse = () => {
  return (
    <div>
<Navigation/>
<h1>Add Course</h1>
<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col xxl-12">

<div className="conatiner">
    <div className="row g-3">
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">


<label htmlFor="" className="form-label">Course Name</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

<label htmlFor="" className="form-label">Duration </label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
<label htmlFor="" className="form-label">Fee</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
<label htmlFor="" className="form-label">Mode</label>
<select name="" id="" className="form-control">
    <option className="options">Online</option>
    <option className="options">Offline</option>
    <option className="options">Hybrid</option>
</select>

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

<label htmlFor="" className="form-label">Trainer</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
<button className="btn btn-dark">INSERT</button>

        </div>
    </div>
</div>


        </div>
    </div>
</div>




    </div>
  )
}

export default AddCourse