import React, { useState } from 'react';
import { IoReorderThreeOutline } from "react-icons/io5";
import { menu } from "./SidebarConfig.js";
import { useNavigate } from "react-router-dom";
import { useDisclosure } from "@chakra-ui/react";
import CreatePostModal from "../Post/CreatePostModel";
import SearchComponent from "../SearchComponent/SearchComponent";

const Sidebar = () => {

  const [activeTab, setActiveTab] = useState("Home");
  const [isSearchVisible, setSearchVisible] = useState(false);

  const navigate = useNavigate();

  const { isOpen, onClose, onOpen } = useDisclosure();

  const handleClick = (title) => {

    setActiveTab(title);

    if (title === "Home") {
      navigate("/");
      setSearchVisible(false);
    }

    else if (title === "Profile") {
      navigate("/username");
      setSearchVisible(false);
    }

    else if (title === "Create") {
      setSearchVisible(false);
      onOpen();
    }

    else if (title === "Search") {
      setSearchVisible(prev => !prev);
    }

    else {
      setSearchVisible(false);
    }
  };

  return (
    <div className="flex">

      {/* Sidebar */}
      <div
        className={`sticky top-0 h-screen border-r bg-white transition-all duration-300
        ${isSearchVisible ? "w-20 px-4" : "w-64 px-8"}`}
      >

        <div className="flex flex-col justify-between h-full">

          <div>

            <div className="pt-8 flex justify-center">

              {isSearchVisible ? (
                <img
                  className="w-8"
                  src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                  alt=""
                />
              ) : (
                <img
                  className="w-40"
                  src="https://i.imgur.com/zqpwkLQ.png"
                  alt=""
                />
              )}

            </div>

            <div className="mt-10">

              {menu.map((item) => (

                <div
                  key={item.title}
                  onClick={() => handleClick(item.title)}
                  className={`flex items-center mb-8 cursor-pointer text-lg
                  ${isSearchVisible ? "justify-center" : ""}`}
                >

                  {activeTab === item.title
                    ? item.activeIcon
                    : item.icon}

                  {!isSearchVisible && (
                    <p
                      className={`ml-5
                      ${activeTab === item.title
                          ? "font-bold"
                          : "font-medium"
                        }`}
                    >
                      {item.title}
                    </p>
                  )}

                </div>

              ))}

            </div>

          </div>

          {/* More Button */}
          <div
            className={`flex items-center pb-8 cursor-pointer
            ${isSearchVisible ? "justify-center" : ""}`}
          >

            <IoReorderThreeOutline className="text-2xl" />

            {!isSearchVisible && (
              <p className="ml-5">More</p>
            )}

          </div>

        </div>

      </div>

      {/* Search Panel */}
      {isSearchVisible && (
        <div className="w-[400px] h-screen border-r bg-white">
          <SearchComponent />
        </div>
      )}

      {/* Create Modal */}
      <CreatePostModal
        isOpen={isOpen}
        onClose={onClose}
      />

    </div>
  );
};

export default Sidebar;