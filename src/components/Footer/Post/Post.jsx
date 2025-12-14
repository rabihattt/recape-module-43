import React from "react";
import { Link, useNavigate } from "react-router";

const Post = ({ post }) => {
  console.log(post);
  const { id, title } = post;
  const style = {
      border: "1px solid red",
    margin: "10px",
    padding: "10px",
    borderRadius: "10px",
  }
  let navigate = useNavigate()
  const handeler =()=>{
    navigate('/laptops')
  }
  return (
    <div>
  
      <div style={style}>
        <p>ID:{id} </p>
      <p>Title:{title}</p>
<Link to={`/posts/${id}`}>show details</Link>
<button onClick={handeler}>Details of:{id}</button>
      </div>
    </div>
  );
};

export default Post;
