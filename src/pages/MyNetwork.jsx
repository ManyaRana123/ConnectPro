import { NavLink } from "react-router-dom";
import { FaMagnifyingGlass } from "react-icons/fa6";
import axiosInstance from "../axios/axiosInstance";
import { Fragment, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Suggestions from "../components/Suggestions";
import ReceivedRequests from "../components/ReceivedRequests";
export default function MyNetwork() {

  const [activeTab, setActiveTab] = useState("suggestions");

      const [sentRequests, setSentRequests] = useState([]);
      const [connections, setConnections] = useState([]);

     return(
       <>
         {/* main content of my network */}
            <div>
              {/* Heading */}
              <h1 className="text-2xl font-bold">My Network</h1>
              <p className="text-gray-600">Manage requests and grow your professional circle.</p>

              {/* Search */}
                      <form className="focus-within:ring-2 focus-within:ring-blue-600 my-6 rounded-full">
                       <div className="flex items-center gap-2 w-full h-9 pl-3 bg-white rounded-full shadow-md">
                       <FaMagnifyingGlass className="text-gray-500"/>
                       <input type="search"  placeholder="Search people, posts, companies..." className="w-full px-1 py-2 text-sm font-semibold text-gray-900 bg-transparent outline-none" />
                       </div>
                      </form>

                    {/* connection suggestion, recieved ,sent, connections */}

                    <div className="grid grid-cols-4  gap-1 bg-[#EBF1F7] rounded-full inline-flex text-gray-600 font-medium text-sm p-1">
                      <button
                          onClick={() => setActiveTab("suggestions")}
                          className="hover:bg-white hover:text-black rounded-full px-4 py-1 focus:bg-green-400 focus:text-white"
                        >
                          Suggestions
                        </button>

                        <button
                          onClick={() => { 
                           setActiveTab("received");
                           getReceivedRequests();
                          }
                        }
                          className="hover:bg-white hover:text-black rounded-full px-4 py-1  focus:bg-green-400 focus:text-white"
                        >
                          Received
                        </button>

                        <button
                          onClick={() => setActiveTab("sent")}
                          className="hover:bg-white hover:text-black rounded-full px-4 py-1  focus:bg-green-400 focus:text-white"
                        >
                          Sent
                        </button>

                        <button
                          onClick={() => setActiveTab("connections")}
                          className="hover:bg-white hover:text-black rounded-full px-4 py-1  focus:bg-green-400 focus:text-white"
                        >
                          Connections
                        </button>
                      
                    </div>
            {/* Suggestionssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss */}
                    {activeTab === "suggestions" && <Suggestions/> }
            
            {/* Sent Requestssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss */}
                    {activeTab === "sent" && <p>Sent Requests</p>}

            {/* Received Requestsssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss */}
                    {activeTab === "received" && <ReceivedRequests/> }

            
            {/* Connectionssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss */}

                    {activeTab === "connections" && <p>Connections</p>}
             </div>
         </>
       )
      }
