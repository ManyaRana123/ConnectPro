
import { useState, useEffect, Fragment } from "react";
import axiosInstance from "../axios/axiosInstance";


export default function ReceivedRequests(){
       const [getPosts, setgetPosts] = useState([]);
          const [receivedRequests, setReceivedRequests] = useState([]);
 

         useEffect(()=>
      {
        getReceivedRequests();
      },[])


    // const getConnections = async()=>{
    //      const result = await axiosInstance.get(`/api/connections/suggestions`);
    //      console.log(result);
    //      setgetPosts(result.users);
    // };



        const getReceivedRequests = async () => {
          const result = await axiosInstance.get(`/api/connections/requests`);
          console.log("heyyyyyyyyyyyyyyyyyyyyy",result);
          setReceivedRequests(result.requests);
      };


        const requestAccepted = async (post)=>{
          const response = await axiosInstance.put(`/api/connections/requests/${post._id}/accept`);
          console.log(response);
        }

        const requestRejected = async (post) => {
          const response = await axiosInstance.delete(`/api/connections/requests/${post._id}/reject` );
          console.log(response);
      };







    return(
        <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
    {receivedRequests?.map((post) => {
        return (
            <Fragment key={post._id}>
                <div className="bg-white shadow-sm border border-gray-200 rounded-2xl overflow-hidden">

                    {/* Cover */}
                    <div className="h-20 w-full bg-gradient-to-r from-blue-500 to-emerald-400"></div>

                    {/* Profile Information */}
                    <div className="flex items-center gap-4 p-5">

                        {/* Profile Image */}
                        <img
                            className="h-18 w-18 shrink-0 border-4 border-teal-500 rounded-full"
                            alt="Priya Sharma"
                            src="https://i.pravatar.cc/120?img=47"
                        />

                        {/* User Details */}
                        <div className="flex-1 min-w-0">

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
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 px-5 pb-5">

                        <button
                            className="flex-1 bg-[#F5FAFF] text-gray-800 font-medium border border-gray-200 py-2 rounded-full hover:bg-emerald-400"
                            onClick={() => {
                                requestAccepted(post);
                            }}
                        >
                            Accept
                        </button>

                        <button
                            className="flex-1 bg-[#F5FAFF] text-gray-800 font-medium border border-gray-200 py-2 rounded-full hover:bg-emerald-400"
                            onClick={() => {
                                requestRejected(post);
                            }}
                        >
                            Reject
                        </button>

                    </div>

                </div>
            </Fragment>
        );
    })}
</div>
        </>
    )
}