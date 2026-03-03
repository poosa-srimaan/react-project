import React from 'react';


export default function Projects(){
    return (
        <>
        <h1 style={{textAlign:"center",marginTop:"30px"}}>PROJECTS</h1>
        <div className="container" style={{display:"flex" , gap: "20px", justifyContent:"center"}}>
            <div className="card mt-4"  style={{ width: "18rem" }}>

                <div className="card-body">
                    <h5 className="card-title">Bank application</h5>
                    <p className="card-text">it is a console based bank application created by java</p>
                </div>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item"><strong>java</strong></li>
           
                </ul>
                <div className="card-body">
                    <a href="https://github.com/poosa-srimaan/JAVA_PRACTISE/tree/main/BankApplication" target="_blank" rel="noreferrer" className="card-link">link</a>
                    
                </div>
            </div>
            <div className="card mt-4"  style={{ width: "18rem" }}>
      
                <div className="card-body">
                    <h5 className="card-title">Tic-Tac-Toe</h5>
                    <p className="card-text">it is console base Tic-Tac-Toe game by java</p>
                </div>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item"><strong>java</strong></li>
                    
                </ul>
                <div className="card-body">
                    <a href="https://github.com/poosa-srimaan/JAVA_PRACTISE/blob/main/AdvanceTicTacToe.java" target="_blank" rel="noreferrer" className="card-link">link</a>
                    
                </div>
            </div>
            <div className="card mt-4"  style={{ width: "18rem" }}>
                <img src="..." className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">student management system</h5>
                    <p className="card-text">it is a console base student management system by java</p>
                </div>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item"><strong>java</strong></li>
                    
                </ul>
                <div className="card-body">
                    <a href="https://github.com/poosa-srimaan/JAVA_PRACTISE/tree/main/student_managament_project" target="_blank" rel="noreferrer" className="card-link">link</a>
                
                </div>
            </div>
            </div>
        </>
    );
}