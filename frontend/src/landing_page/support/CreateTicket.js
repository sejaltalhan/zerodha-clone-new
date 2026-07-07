import React from "react";

function CreateTicket() {
  const linkStyle = {
    textDecoration: "none",
    lineHeight: "2.5",
  };

  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 mb-5">
          To create a ticket, select a relevant topic
        </h1>

        {/* Account Opening */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-plus-circle" aria-hidden="true"></i>{" "}
            Account Opening
          </h4>

          <a href="#" style={linkStyle}>
            Online Account Opening
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Offline Account Opening
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Company, Partnership and HUF Account Opening
          </a>
          <br />

          <a href="#" style={linkStyle}>
            NRI Account Opening
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Charges at Zerodha
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Zerodha IDFC FIRST Bank 3-in-1 Account
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Getting Started
          </a>
        </div>

        {/* Your Zerodha Account */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-user" aria-hidden="true"></i>{" "}
            Your Zerodha Account
          </h4>

          <a href="#" style={linkStyle}>
            Login Credentials
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Account Modification and Segment Addition
          </a>
          <br />

          <a href="#" style={linkStyle}>
            DP ID and Bank Details
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Your Profile
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Transfer and Conversion of Shares
          </a>
        </div>

        {/* Trading Account */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-bar-chart" aria-hidden="true"></i>{" "}
            Your Zerodha Account
          </h4>

          <a href="#" style={linkStyle}>
            Margin/Leverage, Product and Order Types
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Kite Web and Mobile
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Trading FAQs
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Corporate Actions
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Sentinel
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Kite API
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Pi and Other Platforms
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Stockreports+
          </a>
          <br />

          <a href="#" style={linkStyle}>
            GTT
          </a>
        </div>

        {/* Funds */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-credit-card" aria-hidden="true"></i> Funds
          </h4>

          <a href="#" style={linkStyle}>
            Adding Funds
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Fund Withdrawal
          </a>
          <br />

          <a href="#" style={linkStyle}>
            eMandates
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Adding Bank Accounts
          </a>
        </div>

        {/* Console */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-circle-o-notch" aria-hidden="true"></i> Console
          </h4>

          <a href="#" style={linkStyle}>
            Reports
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Ledger
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Portfolio
          </a>
          <br />

          <a href="#" style={linkStyle}>
            60 Day Challenge
          </a>
          <br />

          <a href="#" style={linkStyle}>
            IPO
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Referral Program
          </a>
        </div>

        {/* Coin */}
        <div className="col-4 p-5 mt-2 mb-2">
          <h4>
            <i className="fa fa-circle-o" aria-hidden="true"></i> Coin
          </h4>

          <a href="#" style={linkStyle}>
            Understanding Mutual Funds
          </a>
          <br />

          <a href="#" style={linkStyle}>
            About Coin
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Buying and Selling through Coin
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Starting an SIP
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Managing your Portfolio
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Coin App
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Moving to Coin
          </a>
          <br />

          <a href="#" style={linkStyle}>
            Government Securities
          </a>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;