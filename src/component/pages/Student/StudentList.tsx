import React from 'react'
import { Link } from 'react-router-dom'
import StudentPhoto from "../../../assets/img/studentPhoto/photo.jpg"

function StudentList() {
  return (
    <>
        
        {/* <!-- Bordered Table --> */}
        <div className="content-wrapper">
            <div className="container-xxl flex-grow-1 container-p-y">
                <div className="row">
                    <div className="col">
                        <div className="card">
                        <h5 className="card-header">Bordered Table</h5>
                        <div className="card-body">
                        <div className="table-responsive text-nowrap">
                            <table className="table table-bordered">
                            <thead>
                                <tr className='text-center'>
                                <th> Id</th>
                                <th>Name</th>
                                <th>Roll No</th>
                                <th>Class </th>
                                <th>Section</th>
                                <th>DOB</th>
                                <th>Gender</th>
                                <th>Admission Date</th>
                                <th>Student Photo</th>
                                <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td>Kamal Hossain</td>
                                    <td>2501</td>
                                    <td>XI</td>
                                    <td>A</td>
                                    <td>20/02/2006</td>
                                    <td>Male</td>
                                    <td>25/09/2025</td>
                                    <td><img src={StudentPhoto} alt="" style={{width:"100px"}}/></td>
                                    <td >
                                        <div className="d-flex">
                                            <form action="" className='px-2'>
                                                <button type='button' className='btn btn-secondary'>Update</button>
                                            </form>
                                            <form action="">
                                                <button type='button'  className='btn btn-danger'>Dalete</button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Mohammad Rayhan</td>
                                    <td>2502</td>
                                    <td>XI</td>
                                    <td>A</td>
                                    <td>20/02/2007</td>
                                    <td>Male</td>
                                    <td>25/09/2025</td>
                                    <td><img src={StudentPhoto} alt="" style={{width:"100px"}}/></td>
                                    <td >
                                        <div className="d-flex">
                                            <form action="" className='px-2'>
                                                <button type='button' className='btn btn-secondary'>Update</button>
                                            </form>
                                            <form action="">
                                                <button type='button'  className='btn btn-danger'>Dalete</button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                            </table>
                        </div>
                        </div>
                    </div>
                    </div>
              </div>
            </div>
        </div>
              {/* <!--/ Bordered Table --> */}
    </>
  )
}

export default StudentList