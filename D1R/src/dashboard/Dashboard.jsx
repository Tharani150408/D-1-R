import React,{useState} from "react";

function Dashboard() {
  const [isSubscribed, setIsSubscribed] =useState(false);
   const [likeCount, setLikeCount]=useState(0);

  const handleSubscribe=() => {
    setIsSubscribed(!isSubscribed);
  };
 const handleLike = ()=>{
    setLikeCount(likeCount + 1);
  };
  const handleUnLike=()=>{
    setLikeCount(likeCount -1);
    if(likeCount<0){
      setLikeCount(0)
    }
  }

  return (
    <div>
      <h2>My Dashboard</h2>

    
      <button onClick={handleSubscribe}>
        {isSubscribed ? "Unsubscribe" :"Subscribe"}
       </button> 
      
<button onClick={handleLike}>
  
      Like 
  
</button>{likeCount}
      
     <button onClick={handleUnLike}>
      Unlike 
</button>
    </div>
  );
}

export default Dashboard;

