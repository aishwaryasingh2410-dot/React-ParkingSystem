import DashboardIcon from "../assets/icons/dashboard.svg";
import ShippingIcon from "../assets/icons/shipping.svg";
import ProductIcon from "../assets/icons/product.svg";
import UserIcon from "../assets/icons/user.svg";
import DollarIcon from "../assets/icons/dollar.svg";
import OwnersIcon from "../assets/icons/owners.svg";
import FeedbackIcon from "../assets/icons/feedback.svg";
import BookingIcon from "../assets/icons/booking.svg";

const sidebar_menu = [
  // {
  //   id: 1,
  //   icon: DashboardIcon,
  //   path: "/admin-dashboard",
  //   title: "Dashboard",
  // },
  {
    id: 2,
    icon: UserIcon,
    path: "/admin-customers",
    title: "Customers",
  },
  {
    id: 3,
    icon: ProductIcon,
    path: "/admin-parkingspace",
    title: "Parking Space",
  },
  {
    id: 4,
    icon: BookingIcon,
    path: "/admin-bookings",
    title: "Bookings",
  },
  {
    id: 5,
    icon: FeedbackIcon,
    path: "/admin-feedbacks",
    title: "Feedbacks",
  },
  {
    id: 6,
    icon: OwnersIcon,
    path: "/admin-owners",
    title: "Owners",
  },
  {
    id: 7,
    icon: DollarIcon,
    path: "/admin-revenue",
    title: "Revenue",
  },
];

export default sidebar_menu;
