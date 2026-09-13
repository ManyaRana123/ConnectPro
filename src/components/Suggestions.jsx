
import { useState , useEffect , Fragment} from "react";
import { toast } from "react-toastify";
import axiosInstance from "../axios/axiosInstance";


export default function Suggestions(){
       const [getPosts, setgetPosts] = useState([]);
            const [connecting, setConnecting] = useState(null);


         useEffect(()=>
      {
        getConnections();
      },[])


    const getConnections = async()=>{
         const result = await axiosInstance.get(`/api/connections/suggestions`);
         console.log(result);
         setgetPosts(result.users);
    };


      async function sentConnectionRequest(post){

      if (post.isRequestSent) {
    toast.info("Request already sent");
    return;
      }

      setConnecting(post._id);
       try{
      const response = await axiosInstance.post(`/api/connections/request/${post._id}`);
      console.log(response);
      if(response.success === true){
        toast.success("Connection request sent successfully");
        post.isRequestSent = true;

      }
    }
      catch(error){
         console.log("connection request cannot sent.");
         toast.error("Connection request failed"); 
      }
      finally{
      setConnecting(null);
      }
  }     

    return(
        <>
                     <div className="grid grid-cols-2 gap-5 mt-5">
                          {getPosts?.map((post) => {
                              return (
                              <Fragment key={post._id}>
                                <div className="bg-white shadow-sm border border-gray-200 pb-5 rounded-2xl">
                                <div className="h-16 w-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-t-2xl"></div>
        
                                <img
                                    className="aspect-square h-17 w-17 -mt-7 flex justify-center mx-auto border border-4 border-white rounded-full"
                                    alt="Priya Sharma"
                                    src="https://i.pravatar.cc/120?img=47"
                                />
        
                                <div className="w-full flex flex-col text-center mx-auto">
                                    <p className="font-medium text-md">
                                        {post.firstName} {post.lastName}
                                    </p>
        
                                    <p className="text-sm text-gray-600">
                                        Frontend Engineer at Vercel
                                    </p>
        
                                    <p className="text-xs text-gray-600 pt-2">
                                        12 mutual connections
                                    </p>
                                </div>
        
                                <button
                                    className="bg-[#F5FAFF] text-gray-800 font-medium border border-gray-200 border-2 w-[90%] mx-auto block flex items-center justify-center gap-3 px-4 py-1 rounded-full mt-3 hover:bg-emerald-400"
                                    onClick={() => sentConnectionRequest(post)}
                                    disabled={connecting === post._id}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-user-plus mr-1.5 h-4 w-4"
                                        aria-hidden="true"
                                    >
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <line x1="19" x2="19" y1="8" y2="14" />
                                        <line x1="22" x2="16" y1="11" y2="11" />
                                    </svg>
        
                                                    {connecting === post._id
                                                        ? "Connecting..."
                                                        : post.isRequestSent
                                                        ? "Request Sent"
                                                        : "Connect"}
                                               </button>
                                            </div>
                                      </Fragment>
                                  );
                              })}
                          </div>
                    
        
        </>
    )
}