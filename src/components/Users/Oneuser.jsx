import React, { Suspense, useState } from "react";
import { Link, Navigate, NavLink } from "react-router";
import UserDetails2 from "../UserDetails2/UserDetails2";

const Oneuser = ({ user }) => {

  const { name, id, email, phone } = user;
  const style = {
    border: "1px solid red",
    margin: "10px",
    padding: "10px",
    borderRadius: "10px",
  };
const [showinfo , setShowinfo] = useState(false)

const userpromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res=>res.json())
const [visithome , setVisithome] = useState(false)
if(visithome){
  return <Navigate to='/' ></Navigate>
}

  return (
    <div style={style}>
      <h3>Name:{name} </h3>
      <h3>email:{email} </h3>
      <h3>phone:{phone} </h3>
      <Link to= {`${id}`} >UserDetails</Link>
    <button onClick={()=>{

      setShowinfo(!showinfo)
           
    }}>{showinfo? "Hide" : "Show"}</button>
    {
      showinfo && <Suspense fallback={<span>loading...</span>}>
        <UserDetails2 userpromise ={userpromise} ></UserDetails2>

      </Suspense>
    }
   <button onClick={()=>{

setVisithome(true)
   }}>visitHome</button>
    </div>
  );
};

export default Oneuser;
