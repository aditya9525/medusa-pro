import React from "react"

import UnderlineLink from "@modules/common/components/interactive-link"

import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  // const showFutureSection = pathname === ''
  return (
    <div className="account-page flex justify-center" data-testid="account-page">
      <div className={` account-page-cnt flex w-full bg-white flex flex-col  ${customer ? "items-center" : ""}`}>
        <div
          className={`flex flex-col ${customer ? "custom-account-view small:flex-row" : ""
            }`}
        >
          {/* Show AccountNav only if customer exists */}
          {customer && (
            // <div className="flex">
            <div className="flex w-33">
              <AccountNav customer={customer} />
            </div>
            // </div>

          )}

          {/* Always show children */}
          <div className="custom-account-width">{children}</div>
        </div>
        {customer && (
          <div className="question-section">
            <div className="question-box">
            <h2>Got Questions?</h2>
            <div className="question-content flex">
              <p>You can find frequently asked questions and answers on our customer service page.</p>
              <button className="question-btn animated-button">Customer Service</button>
            </div>
          </div>
          </div>
        )}
        {!customer && (
          <div className="flex flex-col ">
            <section className="future-section flex flex-col">
              <h2 className="future-heading">Join Verdure Atelier Now</h2>
              <div className="future-cards flex">
                <div className="future-card">
                  <h3>Track Your Orders</h3>
                  <p>Follow your orders every step of the way.</p>
                </div>
                <div className="future-card">
                  <h3>Membership Benefits</h3>
                  <p>
                    Check out faster with saved addresses and payment methods.
                  </p>
                </div>
                <div className="future-card">
                  <h3>Book An Appointment</h3>
                  <p>
                    Enjoy priority access to the boutique of your choice at the
                    time and date that suits you.
                  </p>
                </div>
              </div>
            </section>

            {/* <div>
              <UnderlineLink href="/customer-service">
                Customer Service
              </UnderlineLink>
            </div> */}
          </div>
        )}
      </div>
    </div>
  )
}

export default AccountLayout