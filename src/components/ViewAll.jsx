import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navigation from './Navigation'

const ViewAll = () => {

    const[data,changeData] = useState([])

        const fetchData = () => {

            axios.get("https://host-demo-app.onrender.com/api/courses").then(
(response) => {

        changeData(response.data)
}

            ).catch()
        }

useEffect(
    () => {
        fetchData()

    }, []
)

  return (
    <div>
        <Navigation/>
<h1 align="center">View Courses</h1>
<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<div className="container">
    <div className="row g-3">

{data.map(

        (value,index) => {
            return(


                
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<div className="card">
  <div className="card-body">
    <h5 className="card-title">{value.course_name}</h5>
    <p className="card-text">{value.duration}</p>
    <p className="card-text">{value.fee}</p>
    <p className="card-text">{value.mode}</p>
    <p className="card-text">{value.trainer}</p>
    <p className="card-text">{value.created_at}</p>
  </div>
</div>
        </div>
            )
        }

)}


    </div>
</div>

        </div>
    </div>
</div>

    </div>
  )
}

export default ViewAll