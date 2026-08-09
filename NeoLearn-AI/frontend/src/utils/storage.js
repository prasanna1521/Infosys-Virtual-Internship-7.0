export function saveData(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );

}


export function getData(key) {

    const data = localStorage.getItem(key);

    return data
        ? JSON.parse(data)
        : null;

}


export function removeData(key) {

    localStorage.removeItem(key);

}



// ===============================
// USER BASED STORAGE
// ===============================


export function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem("currentUser")
    );

}



export function getUserData() {


    const currentUser = getCurrentUser();


    if(!currentUser){
        return null;
    }


    const users =

    JSON.parse(
        localStorage.getItem("users")
    ) || {};



    return users[currentUser.email] || {

        xp:0,

        coins:0,

        completedLessons:[],

        streak:0

    };


}



export function updateUserData(data){


    const currentUser = getCurrentUser();


    if(!currentUser){
        return;
    }



    const users =

    JSON.parse(
        localStorage.getItem("users")
    ) || {};



    users[currentUser.email] = {


        ...users[currentUser.email],

        ...data


    };



    localStorage.setItem(

        "users",

        JSON.stringify(users)

    );


}