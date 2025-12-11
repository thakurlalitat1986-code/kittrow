import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Dashboard.css";
import "./Tooltip.css"; // Make sure to create this CSS file or include the styles below in your stylesheet
import UserList from "../components/UserList";
import UserView from "../components/UserView"; // Import UserView component
import RequestFormList from "../components/RequestFormList";
import DashboardBuy from "../components/DashboardBuy";
import UpdatePassword from "../components/UpdatePassword"; // Adjusted import path
import UpdateEmail from "../components/UpdateEmail";
import BankInfoCard from "../components/BankInfoCard";
import Varificatinstatus from "../components/Varificatinstatus";

// import AlluserBankList from "../components/AlluserBankList";
// import UserBankUpdate from "../components/UserBankUpdate";
import BuysellAllList from "../components/BuysellAllList";
import UsersideTransiction from "../components/UsersideTransiction";
import CommissionRateManager from "../components/CommissionRateManager";
import SumsubVerification from "../components/SumsubVerification";
import AddBank from "../components/AddBank";


const Dashboard = ({ role, onLogoutClick }) => {
  const [activeTab, setActiveTab] = useState(
    role === "admin" ? "userList" : "buysell"
  );
  const [selectedUserId, setSelectedUserId] = useState(null); // To store selected user ID
  const [selectedCurrency, setSelectedCurrency] = useState(null); // Manage selected currency

  // const [selectedBank, setSelectedBank] = useState(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false); // Separate state for email modal
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const navigate = useNavigate();

  const handleViewUser = (userId) => {
    setSelectedUserId(userId); // Set the selected user ID when "View" button is clicked
    setActiveTab("userView"); // Change to userView tab
  };
  
  const handleTabChange = (tab) => {
    // if (tab === "UserbankdetailsList") {
    //   setSelectedBank(null); // Reset selectedBank when switching to the "UserbankdetailsList" tab
    // }
    if (tab === "addBankdetails") {
      setSelectedCurrency(null);  // Reset the currency state when switching to Add Bank tab
    }
    setActiveTab(tab);
  };

  const handleLogout = () => {
    onLogoutClick();
    localStorage.clear();
    navigate("/");
  };

  const openPasswordModal = () => setShowPasswordModal(true);
  const closePasswordModal = () => setShowPasswordModal(false);

  const openEmailModal = () => setShowEmailModal(true);
  const closeEmailModal = () => setShowEmailModal(false);

  const openVerificationPopup = (e) => {
    e.preventDefault();
    setShowVerificationModal(true);
  };

  return (
    <div className="outer-box sec-space">
      <div className="container">
        <div className="top-p">
          {role === "user" && (
            <>
              <a
                href="#"
                className="verify-m"
                onClick={(e) => openVerificationPopup(e)}
              >
                <img
                  src="images/verify-shield-not-completed.svg"
                  alt="All Users"
                />{" "}
                Verify Account
                <span className="tooltip-text">Boost your cashback limits while reducing exchange risk with a simple of fast KYC process</span>
              </a>
            </>
          )}
          <a href="#" className="logot" onClick={handleLogout}>
            Logout
          </a>
        </div>

        <div className="row">
          <div className="col-sm-3">
            <div className="left-lnk">
              <ul>
                {role === "admin" && (
                  <>
                    <li>
                      <a
                        className={activeTab === "userList" ? "active" : ""}
                        onClick={() => handleTabChange("userList")}
                      >
                        <img
                          src="images/Group_4226_7e84fe170a.svg"
                          alt="All Users"
                        />{" "}
                        All Users
                      </a>
                    </li>
                    <li>
                      <a
                        className={activeTab === "requestList" ? "active" : ""}
                        onClick={() => handleTabChange("requestList")}
                      >
                        <img
                          src="images/Group_4226_7e84fe170a.svg"
                          alt="All Requests"
                        />{" "}
                        All Enquirys
                      </a>
                    </li>
                    <li>
                      <a
                        className={
                          activeTab === "buyselltransaction" ? "active" : ""
                        }
                        onClick={() => handleTabChange("buyselltransaction")}
                      >
                        <img
                          className="ma"
                          src="images/menu-history-icon.svg"
                          alt="buyselltransaction"
                        />{" "}
                        Buy/Sell Transaction
                      </a>
                    </li>
                    <li>
                      <a
                        className={
                          activeTab === "addBankdetails" ? "active" : ""
                        }
                        onClick={() => handleTabChange("addBankdetails")}
                      >
                        <img
                          className="ma"
                          src="images/Group_4226_7e84fe170a.svg"
                          alt="addbankdetails"
                        />{" "}
                        Add Bank Details
                      </a>
                    </li>
                    {/* <li>
                      <a
                        className={
                          activeTab === "UserbankdetailsList" ? "active" : ""
                        }
                        onClick={() => handleTabChange("UserbankdetailsList")}
                      >
                        <img
                          src="images/menu-aml-check-icon.svg"
                          alt="Bank information"
                        />{" "}
                        All Bank's Details
                      </a>
                    </li> */}
                    <li>
                      <a
                        className={activeTab === "ratedetails" ? "active" : ""}
                        onClick={() => handleTabChange("ratedetails")}
                      >
                        <img
                          src="images/menu-aml-check-icon.svg"
                          alt="Rate information"
                        />{" "}
                        Set Range
                      </a>
                    </li>
                  </>
                )}
                {role === "user" && (
                  <>
                    <li>
                      <a
                        className={activeTab === "buysell" ? "active" : ""}
                        onClick={() => handleTabChange("buysell")}
                      >
                        <img src="images/menu-balance-icon.png" alt="BuySell" />{" "}
                        BuySell
                      </a>
                    </li>
                    <li>
                      <a
                        className={
                          activeTab === "myTransictions" ? "active" : ""
                        }
                        onClick={() => handleTabChange("myTransictions")}
                      >
                        <img
                          src="images/menu-history-icon.svg"
                          alt="myTransictions"
                        />{" "}
                        Transactions History
                      </a>
                    </li>
                    <li>
                  <a
                    className={activeTab === "bankdetails" ? "active" : ""}
                    onClick={() => handleTabChange("bankdetails")}
                  >
                    <img
                      src="images/menu-aml-check-icon.svg"
                      alt="Bank information"
                    />{" "}
                    Bank Information
                  </a>
                </li>
                  </>
                )}
                <li>
                  <a
                    className={activeTab === "setting" ? "active" : ""}
                    onClick={() => handleTabChange("setting")}
                  >
                    <img src="images/menu-settings-icon.png" alt="Settings" />{" "}
                    Settings
                  </a>
                </li>
                
              </ul>
            </div>
          </div>

          <div className={activeTab === "buysell" || activeTab === "setting" || activeTab === "addBankdetails" ? "col-sm-6" : "col-sm-9"}>
              <div className="tab-content">
              {activeTab === "userList" && <UserList onViewUser={handleViewUser} />}
              {activeTab === "userView" && <UserView userId={selectedUserId} />}
              {activeTab === "requestList" && <RequestFormList />}
              {activeTab === "buyselltransaction" && <BuysellAllList />}
              {activeTab === "bankdetails" && <BankInfoCard />}
              {activeTab === "addBankdetails" && (
                <AddBank resetCurrency={setSelectedCurrency} selectedCurrency={selectedCurrency} />
              )}

              {/* {activeTab === "UserbankdetailsList" && !selectedBank && (
                <AlluserBankList onEdit={setSelectedBank} />
              )} */}
              {/* Show UserBankUpdate if a bank is selected for editing */}
              {/* {activeTab === "UserbankdetailsList" && selectedBank && (
                <UserBankUpdate bank={selectedBank} />
              )} */}
              {activeTab === "ratedetails" && <CommissionRateManager />}
              {activeTab === "buysell" && <DashboardBuy />}
              {activeTab === "myTransictions" && <UsersideTransiction />}
              {activeTab === "setting" && (
                <div className="acc-set">
                  <h4>Account Settings</h4>
                  <a href="#" onClick={openPasswordModal}>
                    Change password
                  </a>
                  <hr />
                  <h4>Update Email</h4>
                  <a href="#" onClick={openEmailModal}>
                    Change Email
                  </a>
                  <hr />
                  {role === "user" && (
                    <>
                      <h4>Varification Status</h4>
                      {/* <a
                        href="#"
                        className="verify"
                        onClick={(e) => openVerificationPopup(e)}
                      >
                        Verify Account
                      </a> */}
                      <Varificatinstatus/>

                    </>
                  )}
                </div>
              )}
            </div>
          </div>
          {/* Conditionally render the additional col-sm-3 section for "buysell" or "setting" */}
          {(activeTab === "buysell" || activeTab === "setting" || activeTab === "addBankdetails") && (
            <div className="col-sm-3">
              <div className="rt-ban">
              <img src="/kittrow/images/add-banner.jpg" alt="sideimg" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Update Password */}
      <div
        className={`modal ${showPasswordModal ? "show" : ""} updata`}
        style={{ display: showPasswordModal ? "block" : "none" }}
        tabIndex="-1"
        role="dialog"
        aria-hidden={!showPasswordModal}
      >
        <div className="col-sm-12">
          <div className="modal-dialog" role="document">
            <div className="modal-content ">
              <div className="modal-header">
                <h5 className="modal-title">Update Password</h5>
                <button
                  type="button"
                  className="close"
                  onClick={closePasswordModal}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <UpdatePassword />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Update Email */}
      <div
        className={`modal ${showEmailModal ? "show" : ""} updata`}
        style={{ display: showEmailModal ? "block" : "none" }}
        tabIndex="-1"
        role="dialog"
        aria-hidden={!showEmailModal}
      >
        <div className="col-sm-12">
          <div className="modal-dialog" role="document">
            <div className="modal-content ">
              <div className="modal-header">
                <h5 className="modal-title">Update Email </h5>
                <button
                  type="button"
                  className="close"
                  onClick={closeEmailModal}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <UpdateEmail />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for SumsubVerification */}
      <div
        className={`modal ${showVerificationModal ? "show" : ""} verify-modal`}
        style={{ display: showVerificationModal ? "block" : "none" }}
        tabIndex="-1"
        role="dialog"
        aria-hidden={!showVerificationModal}
      >
        <div className="col-sm-12">
          <div className="modal-dialog" role="document">
            <div
              className="modal-content"
              style={{ backgroundColor: "transparent" }}
            >
              <div className="modal-body">
                <SumsubVerification />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
