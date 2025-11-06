import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

// Layout
import UserLayout from "./common/UserLayout.jsx";

// Pages
import HomePage from "./components/home.jsx";
import Login from "./components/login.jsx";
import Signup from "./components/signup.jsx";
import Profile from "./components/profile.jsx";
import UpdateProfile from "./components/updateProfile.jsx";
import UpdateImage from "./components/UpdateImage.jsx";
import NewProduct from "./components/newProduct.jsx";
import DeleteProduct from "./components/deleteproduct.jsx";
import ChatWindow from "./components/chatWindow.jsx";
import BlockPage from "./components/blocks.jsx";
import AddBlock from "./components/addBlock.jsx";
import UpdateBlock from "./components/updateBlock.jsx";
import Attendance from "./components/attendance.jsx";
import Inventory from "./components/inventory.jsx";
import AddItem from "./components/additem.jsx";
import UpdateItem from "./components/updateitem.jsx";
import Expenses from "./components/expenses.jsx";
import AddExpense from "./components/addexpense.jsx";
import UpdateExpenses from "./components/updateexpense.jsx";
import Revenues from "./components/revenue.jsx";
import AddRevenue from "./components/addrevenue.jsx";
import UpdateRevenue from "./components/updaterevenue.jsx";
import CropAnalytics from "./components/cropAnalytics.jsx";
import Tasks from "./components/task.jsx";
import AddTask from "./components/addtask.jsx";
import UpdateTasks from "./components/updateTask.jsx";
import Ai from "./components/ai.jsx";
import Blocks from "./components/blocksCard.jsx";
import Planner from "./components/Planner.jsx";
import FinanceOverview from "./components/financeOverview.jsx";
import Brain from "./components/Brain.jsx";
import EquipmentDashboard from "./components/equipments.jsx";
import AnalyticsOverview from "./components/analyticsOverview.jsx";
import SalesDashboard from "./components/salesDashBoard.jsx";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />

      <Routes>
        {/* ✅ Layout wraps all pages */}
        <Route path="/" element={<UserLayout />}>
          {/* ✅ Default page when app loads */}
          <Route index element={<HomePage />} />

          {/* 🔐 Auth */}
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />

          {/* 👤 Profile */}
          <Route path="profile" element={<Profile />} />
          <Route path="updateprofile" element={<UpdateProfile />} />
          <Route path="updateimage" element={<UpdateImage />} />

          {/* 🛒 Products */}
          <Route path="newproduct" element={<NewProduct />} />
          <Route path="deleteproduct" element={<DeleteProduct />} />

          {/* 💬 Chat */}
          <Route path="chats" element={<ChatWindow />} />

          {/* 🧱 Blocks */}
          <Route path="block" element={<BlockPage />} />
          <Route path="addblock" element={<AddBlock />} />
          <Route path="updateblock/:id" element={<UpdateBlock />} />

          {/* 📋 Attendance & Inventory */}
          <Route path="attendance" element={<Attendance />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="additem" element={<AddItem />} />
          <Route path="updateitem/:id" element={<UpdateItem />} />

          {/* 💰 Expenses & Revenue */}
          <Route path="expenses" element={<Expenses />} />
          <Route path="addexpense" element={<AddExpense />} />
          <Route path="updateexpense/:id" element={<UpdateExpenses />} />
          <Route path="revenue" element={<Revenues />} />
          <Route path="addrevenue" element={<AddRevenue />} />
          <Route path="updaterevenue/:id" element={<UpdateRevenue />} />

          {/* 🌿 Analytics & Tasks */}
          <Route path="cropanalytics" element={<CropAnalytics />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="addtask" element={<AddTask />} />
          <Route path="updatetask/:id" element={<UpdateTasks />} />

          <Route path="ai" element={<Ai/>}/>

          <Route path="/blockscard" element={<Blocks/>}/>
          <Route path="/planner" element={<Planner/>}/>
          <Route path="/finances" element={<FinanceOverview/>}/>
          <Route path="/Brain" element={<Brain/>}/>
          <Route path="/equipment" element={<EquipmentDashboard/>}/>
          <Route path="/analytics" element={<AnalyticsOverview/>}/>
          <Route path="/sales" element={<SalesDashboard/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
