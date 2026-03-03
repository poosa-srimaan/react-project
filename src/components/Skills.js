import React from "react";

export default function Skills(){
    return (
        <>
            <div className="container" style={{margin:"0",padding:"0",minHeight:"60vh",minWidth:"100%" , display:"flex",justifyContent:"space-around",textAlign:"center",marginLeft:"10px"}}>
                <div style={{minHeight:"50vh" , minWidth : "30%",border:"2px solid red"}}>
                    <h4>programming skills</h4>
                    <p style={{marginTop:"7"}}>python</p>
                    <div className="progress" role="progressbar" aria-label="Default striped example" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar progress-bar-striped" style={{width: "10%"}}></div>
                </div>
                <p style={{marginTop:"7"}}>java</p>
                <div className="progress" role="progressbar" aria-label="Success striped example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar progress-bar-striped bg-success" style={{width: "25%"}}></div>
                </div>
                <p style={{marginTop:"7"}}>mysql</p>
                <div className="progress" role="progressbar" aria-label="Info striped example" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar progress-bar-striped bg-info" style={{width: "50%"}}></div>
                </div>
                </div>
                <div style={{minHeight:"50vh" , minWidth : "30%",border:"2px solid red"}}>
                    <h4>tools</h4>
                </div>
                <div style={{minHeight:"50vh" , minWidth : "30%",border:"2px solid red"}}>
                    <h4>soft skills</h4>
                </div>
                
            </div>
        </>
    );
}