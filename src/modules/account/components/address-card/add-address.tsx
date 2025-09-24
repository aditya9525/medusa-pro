"use client"

import { Plus } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"
import { useEffect, useState, useActionState } from "react"

import useToggleState from "@lib/hooks/use-toggle-state"
import CountrySelect from "@modules/checkout/components/country-select"
import Input from "@modules/common/components/input"
import Modal from "@modules/common/components/modal"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import { HttpTypes } from "@medusajs/types"
import { addCustomerAddress } from "@lib/data/customer"

const AddAddress = ({
  region,
  addresses,
}: {
  region: HttpTypes.StoreRegion
  addresses: HttpTypes.StoreCustomerAddress[]
}) => {
  const [successState, setSuccessState] = useState(false)
  const { state, open, close: closeModal } = useToggleState(false)

  const [formState, formAction] = useActionState(addCustomerAddress, {
    isDefaultShipping: addresses.length === 0,
    success: false,
    error: null,
  })

  const close = () => {
    setSuccessState(false)
    closeModal()
  }

  useEffect(() => {
    if (successState) {
      close()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successState])

  useEffect(() => {
    if (formState.success) {
      setSuccessState(true)
    }
  }, [formState])

  return (
    <>
      <button
        className="border border-ui-border-base p-5 min-h-[220px] h-full flex items-center gap-1 justify-center"
        onClick={open}
        data-testid="add-address-button"
      >
        <Plus />
        <span className="new-address-btn">New address</span>
      </button>

      <Modal isOpen={state} close={close} data-testid="add-address-modal">
        <Modal.Title>
          <Heading className="mb-2">Add address</Heading>
        </Modal.Title>
        <form action={formAction} className="address-form">
          <Modal.Body>
            <div className="adress-popup-itmes">
              <div className="flex gap-3 pb-2">
                <Input
                  label=""
                  title="First Name*"
                  name="first_name"
                  required
                  autoComplete="given-name"
                  data-testid="first-name-input"
                  className="custom-input"
                />
                <Input
                  label=""
                  name="last_name"
                  title="Last Name*"
                  required
                  autoComplete="family-name"
                  data-testid="last-name-input"
                  className="custom-input"
                />
              </div>
              <Input
                label=""
                title="Company"
                name="company"
                autoComplete="organization"
                data-testid="company-input"
                className="custom-input mb-2"
              />
              <Input
                label=""
                title="Address*"
                name="address_1"
                required
                autoComplete="address-line1"
                data-testid="address-1-input"
                className="custom-input mb-2"
              />
              <Input
                label=""
                title="Apartment, Suits, etc"
                name="address_2"
                autoComplete="address-line2"
                data-testid="address-2-input"
                className="custom-input mb-2"
              />
              <div className="grid grid-cols-[144px_1fr] gap-x-2 pb-2">
                <Input
                  label=""
                  title="Postal Code*"
                  name="postal_code"
                  required
                  autoComplete="postal-code"
                  data-testid="postal-code-input"
                  className="custom-input"
                />
                <Input
                  label=""
                  title="City*"
                  name="city"
                  required
                  autoComplete="locality"
                  data-testid="city-input"
                  className="custom-input"
                />
              </div>
              <Input
                label=""
                title="Province/State"
                name="province"
                autoComplete="address-level1"
                data-testid="state-input"
                className="custom-input mb-2"
              />
              <Input
                // region={region}
                label=""
                name="country_code"
                title="India"
                required
                autoComplete="country"
                data-testid="country-select"
                className="custom-input mb-2"
              />
              <Input
                label=""
                title="Phone"
                name="phone"
                autoComplete="phone"
                data-testid="phone-input"
                className="custom-input"
              />
            </div>
            {formState.error && (
              <div
                className="text-rose-500 text-small-regular py-2"
                data-testid="address-error"
              >
                {formState.error}
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <div className="flex gap-3 mt-6">
              <Button
                type="reset"
                variant="secondary"
                onClick={close}
                className="popup-cancel-btn"
                data-testid="cancel-button"
              >
                Cancel
              </Button>
              <SubmitButton data-testid="save-button" className="save-changes-btn animated-button">Save</SubmitButton>
            </div>
          </Modal.Footer>
        </form>
      </Modal>

    </>
  )
}

export default AddAddress