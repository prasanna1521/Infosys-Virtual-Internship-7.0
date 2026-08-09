import {useState} from "react";


function useAuth(){


const [user,setUser]=useState(

JSON.parse(
localStorage.getItem("user")
)

);



function login(userData){


localStorage.setItem(

"user",

JSON.stringify(userData)

);



setUser(userData);


}



function logout(){


localStorage.removeItem(
"user"
);



setUser(null);


}



function isAuthenticated(){


return user !== null;


}



return{


user,

login,

logout,

isAuthenticated


};


}


export default useAuth;