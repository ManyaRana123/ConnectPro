
import { useState, useEffect, Fragment } from "react";
import axiosInstance from "../axios/axiosInstance";


export default function ReceivedRequests(){
       const [getPosts, setgetPosts] = useState([]);
          const [receivedRequests, setReceivedRequests] = useState([]);
 

        const getReceivedRequests = async () => {
          const result = await axiosInstance.get(`/api/connections/requests`);
          console.log("heyyyyyyyyyyyyyyyyyyyyy",result);
          setReceivedRequests(result.users);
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
        <div className="grid grid-cols-2 gap-5 mt-5">
                          {getPosts?.map((post) => {
                              return (
                              <Fragment key={post._id}>
                                <div className="bg-white shadow-sm border border-gray-200 pb-5 rounded-2xl">
                                <div className="h-20 w-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-t-2xl"></div>
                                <div className="flex items-center">
                                <img
                                    className="aspect-square h-18 w-18 mx-5 flex justify-center border border-4 border-teal-500 rounded-full"
                                    alt="Priya Sharma"
                                    src="https://i.pravatar.cc/120?img=47"
                                />
                                <div className="flex mt-3">
                                <div className="w-full flex flex-col text-start mx-auto">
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
                                <div className="flex gap-3 px-6 h-16">
                                <button
                                    className="bg-[#F5FAFF] text-gray-800 font-medium border border-gray-200 border-2 w-[100%] mx-auto flex items-center justify-center gap-3 px-4 py-1 rounded-full mt-3 hover:bg-emerald-400"
                                    onClick={()=>{ requestAccepted(post);}}
                                  >
                                    Accept
                                 </button>
                                  <button
                                    className="bg-[#F5FAFF] text-gray-800 font-medium border border-gray-200 border-2 w-[100%] mx-auto flex items-center justify-center gap-3 px-4 py-1 rounded-full mt-3 hover:bg-emerald-400"
                                     onClick={()=>{ requestRejected(post);}}
                                  >
                                    Reject
                                 </button>
                                 </div>
                                 </div>
                                 </div>
                                 </div>
                                </Fragment>
                                );
                             })}
                        </div>
        </>
    )
}