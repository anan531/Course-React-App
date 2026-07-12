import React, { useState } from 'react'
import Navigation from './Navigation'
import axios from 'axios'

const AddCourse = () => {

      const[input,changeInput] = useState(

                {   
                        "course_name": "",  
                        "duration": "",
                        "fee": "", 
                        "mode": "",   
                        "trainer": ""

             }

        )

       const inputHandler = (event) => {

                changeInput({...input,[event.target.name]:event.target.value})


       } 


       const readValue = () => {


                console.log(input)

                axios.post("https://host-demo-app.onrender.com/api/add-course",input).then(

                        (response) => {

                                console.log(response.data)

                                alert("Course added succesfully")

                        }

                ).catch(

                        (error) => {

                                console.error("Error adding course:" , error)

                                alert("Failed to add course")

                        }

                )

                 

       }



  return (
    <div>
<Navigation/>
<h1 align="center">Insert Course</h1>
<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col xxl-12">

<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">


<label htmlFor="" className="form-label">Course Name</label>
<input type="text" className="form-control" name="course_name" value={input.course_name} onChange={inputHandler}/>

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

<label htmlFor="" className="form-label">Duration </label>
<input type="text" className="form-control" name="duration" value={input.duration} onChange={inputHandler}/>

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
<label htmlFor="" className="form-label">Fee</label>
<input type="text" className="form-control" name="fee" value={input.fee} onChange={inputHandler}/>

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
<label htmlFor="" className="form-label">Mode</label>
<select id="" className="form-control" name="mode" value={input.mode} onChange={inputHandler}>
    <option value="Online" className="options">Online</option>
    <option value="Offline" className="options">Offline</option>
    <option  value="Hybrid" className="options">Hybrid</option>
</select>

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

<label htmlFor="" className="form-label">Trainer</label>
<input type="text" className="form-control" name="trainer" value={input.trainer} onChange={inputHandler}/>

        </div>
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
<button className="btn btn-dark" onClick={readValue}>SUBMIT</button>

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