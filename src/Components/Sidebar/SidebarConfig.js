import {
  AiFillMessage,
  AiFillPlusCircle,
  AiFillHeart,
  AiFillHome,
  AiFillCompass,
  AiOutlineCompass,
  AiOutlineHome,
  AiOutlinePlusCircle,
  AiOutlineSearch,
  AiOutlineMessage
} from "react-icons/ai";

import { RiVideoLine } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { AiOutlineHeart } from "react-icons/ai";


export const menu = [
  {
    title: "Home",
    icon: <AiOutlineHome />,
    activeIcon: <AiFillHome />
  },
  {
    title: "Search",
    icon: <AiOutlineSearch />,
    activeIcon: <AiOutlineSearch />
  },
  {
    title: "Explore",
    icon: <AiOutlineCompass />,
    activeIcon: <AiFillCompass />
  },
  {
    title: "Reels",
    icon: <RiVideoLine />,
    activeIcon: <RiVideoLine />
  },
  {
    title: "Message",
    icon: <AiOutlineMessage />,
    activeIcon: <AiFillMessage />
  },
  {
    title: "Notification",
    icon: <AiOutlineHeart />,
    activeIcon: <AiFillHeart />
  },
  {
    title: "Create",
    icon: <AiOutlinePlusCircle />,
    activeIcon: <AiFillPlusCircle />
  },
  {
    title: "Profile",
    icon: <CgProfile />,
    activeIcon: <CgProfile />
  }
];