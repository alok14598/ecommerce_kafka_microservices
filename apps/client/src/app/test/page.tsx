import { getToken, useAuth } from "@clerk/nextjs";
import { getAuth } from "@clerk/nextjs/server";

const Test = async () => {
    const {getToken} = useAuth();

    const token= await getToken()

    const res=fetch("http://localhost:8000/test",{
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return <div>test</div>
}

export default Test