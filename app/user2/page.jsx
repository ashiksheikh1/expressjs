const getUser = async()=>{
    const res =await fetch ("http://localhost:8000/user")
    return res.json()

}
 
const User2Page = async() => {
    const getdata = getUser()
    return (
        <div>
            
        </div>
    );
};

export default User2Page;