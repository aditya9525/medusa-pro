"use client"

import React, { useEffect, useState, useActionState } from "react"
import { PencilSquare as Edit, Trash } from "@medusajs/icons"
import { Button, Heading, Text, clx } from "@medusajs/ui"

import useToggleState from "@lib/hooks/use-toggle-state"
import CountrySelect from "@modules/checkout/components/country-select"
import Input from "@modules/common/components/input"
import Modal from "@modules/common/components/modal"
import Spinner from "@modules/common/icons/spinner"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import { HttpTypes } from "@medusajs/types"
import {
  deleteCustomerAddress,
  updateCustomerAddress,
} from "@lib/data/customer"

type EditAddressProps = {
  region: HttpTypes.StoreRegion
  address: HttpTypes.StoreCustomerAddress
  isActive?: boolean
}

const EditAddress: React.FC<EditAddressProps> = ({
  region,
  address,
  isActive = false,
}) => {
  const [removing, setRemoving] = useState(false)
  const [successState, setSuccessState] = useState(false)
  const { state, open, close: closeModal } = useToggleState(false)

  const [formState, formAction] = useActionState(updateCustomerAddress, {
    success: false,
    error: null,
    addressId: address.id,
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

  const removeAddress = async () => {
    setRemoving(true)
    await deleteCustomerAddress(address.id)
    setRemoving(false)
  }

  return (
    <>
      <div
        className={clx(
          "border rounded-lg p-6 min-h-[240px] h-full w-full flex flex-col justify-between transition-all duration-200 hover:shadow-md bg-white",
          {
            "border-ui-border-interactive ring-2 ring-ui-border-interactive": isActive,
            "border-ui-border-base hover:border-ui-border-interactive": !isActive,
          }
        )}
        data-testid="address-container"
      >
        <div className="flex flex-col space-y-3">
          <div className="flex items-start justify-between">
            <Heading
              className="text-left text-lg font-semibold text-ui-fg-base"
              data-testid="address-name"
            >
              {address.first_name} {address.last_name}
            </Heading>
            {isActive && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-ui-bg-interactive text-ui-fg-on-inverted">
                Default
              </span>
            )}
          </div>
          <Text className="text-xs font-bold text-ui-fg-muted uppercase tracking-wide">Company</Text>
          
          {address.company && (
              // <Text className="text-xs font-bold text-ui-fg-muted uppercase tracking-wide">Company</Text>

            <Text
              className="text-sm text-ui-fg-muted font-medium m-0"
              data-testid="address-company"
            >
              {address.company}
            </Text>
          )}
          
          <div className="space-y-2">
            <div>
              <Text className="text-xs font-bold text-ui-fg-muted uppercase tracking-wide">Address</Text>
              <Text className="text-sm text-ui-fg-base font-medium" data-testid="address-address">
                {address.address_1}
                {address.address_2 && <span>, {address.address_2}</span>}
              </Text>
            </div>
            <div>
              <Text className="text-xs font-bold text-ui-fg-muted uppercase tracking-wide">City & Postal Code</Text>
              <Text className="text-sm text-ui-fg-muted" data-testid="address-postal-city">
                {address.postal_code}, {address.city}
              </Text>
            </div>
            <div>
              <Text className="text-xs font-bold text-ui-fg-muted uppercase tracking-wide">Province & Country</Text>
              <Text className="text-sm text-ui-fg-muted" data-testid="address-province-country">
                {address.province && `${address.province}, `}
                {address.country_code?.toUpperCase()}
              </Text>
            </div>
            {address.phone && (
              <div>
                <Text className="text-xs font-bold text-ui-fg-muted uppercase tracking-wide">Phone</Text>
                <Text className="text-sm text-ui-fg-muted" data-testid="address-phone">
                  {address.phone}
                </Text>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-end gap-x-3 pt-4 border-t border-ui-border-base">
          <button
            className="inline-flex items-center gap-x-2 px-3 py-2 text-sm font-medium text-ui-fg-interactive hover:text-ui-fg-interactive-hover hover:bg-ui-bg-subtle rounded-md transition-colors"
            onClick={open}
            data-testid="address-edit-button"
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button
            className="inline-flex items-center gap-x-2 px-3 py-2 text-sm font-medium text-ui-fg-subtle hover:text-ui-fg-base hover:bg-ui-bg-subtle rounded-md transition-colors"
            onClick={removeAddress}
            data-testid="address-delete-button"
          >
            {removing ? <Spinner className="w-4 h-4" /> : <Trash className="w-4 h-4" />}
            Remove
          </button>
        </div>
      </div>

      <Modal isOpen={state} close={close} data-testid="edit-address-modal" maxWidthClass="max-w-2xl">
        <Modal.Title>
          <div className="flex items-center gap-x-3 px-0 sm:px-4">
            <div className="w-10 h-10 rounded-full bg-ui-bg-subtle flex items-center justify-center">
              <Edit className=" text-ui-fg-muted" />
            </div>
            <div>
              <Heading className="text-xl font-semibold">Edit Address</Heading>
              <Text className="text-sm text-ui-fg-muted mt-1">
                Update your address information
              </Text>
            </div>
          </div>
        </Modal.Title>
        
        <form action={formAction} className="address-form">
          <input type="hidden" name="addressId" value={address.id} />
          <Modal.Body className="px-0 sm:px-4">
            <div className="space-y-6">
              {/* Personal Information Section */}
              <div className="space-y-4">
                <div className="border-b border-ui-border-base pb-2">
                  <Text className="text-sm font-medium text-ui-fg-base">Personal Information</Text>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="First name"
                    name="first_name"
                    required
                    autoComplete="given-name"
                    defaultValue={address.first_name || undefined}
                    data-testid="first-name-input"
                    className="w-full border border-ui-border-base rounded-md p-2"
                  />
                  <Input
                    label="Last name"
                    name="last_name"
                    required
                    autoComplete="family-name"
                    defaultValue={address.last_name || undefined}
                    data-testid="last-name-input"
                    className="w-full border border-ui-border-base rounded-md p-2"
                  />
                </div>
                <Input
                  label="Company (Optional)"
                  name="company"
                  autoComplete="organization"
                  defaultValue={address.company || undefined}
                  data-testid="company-input"
                  className="w-full border border-ui-border-base rounded-md p-2"
                />
              </div>

              {/* Address Information Section */}
              <div className="space-y-4">
                <div className="border-b border-ui-border-base pb-2">
                  <Text className="text-sm font-medium text-ui-fg-base">Address Information</Text>
                </div>
                <Input
                  label="Street Address"
                  name="address_1"
                  required
                  autoComplete="address-line1"
                  defaultValue={address.address_1 || undefined}
                  data-testid="address-1-input"
                  className="w-full border border-ui-border-base rounded-md p-2"
                />
                <Input
                  label="Apartment, suite, etc. (Optional)"
                  name="address_2"
                  autoComplete="address-line2"
                  defaultValue={address.address_2 || undefined}
                  data-testid="address-2-input"
                  className="w-full border border-ui-border-base rounded-md p-2"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Input
                    label="Postal Code"
                    name="postal_code"
                    required
                    autoComplete="postal-code"
                    defaultValue={address.postal_code || undefined}
                    data-testid="postal-code-input"
                    className="w-full border border-ui-border-base rounded-md p-2"
                  />
                  <Input
                    label="City"
                    name="city"
                    required
                    autoComplete="locality"
                    defaultValue={address.city || undefined}
                    data-testid="city-input"
                    className="w-full sm:col-span-2 border border-ui-border-base rounded-md p-2"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Province / State (Optional)"
                    name="province"
                    autoComplete="address-level1"
                    defaultValue={address.province || undefined}
                    data-testid="state-input"
                    className="w-full border border-ui-border-base rounded-md p-2"
                  />
                  <CountrySelect
                    name="country_code"
                    region={region}
                    required
                    autoComplete="country"
                    defaultValue={address.country_code || undefined}
                    data-testid="country-select"
                    className="w-full border border-ui-border-base rounded-md"
                  />
                </div>
                <Input
                  label="Phone Number (Optional)"
                  name="phone"
                  autoComplete="phone"
                  defaultValue={address.phone || undefined}
                  data-testid="phone-input"
                  className="w-full border border-ui-border-base rounded-md p-2"
                />
              </div>
            </div>
            
            {formState.error && (
              <div className="mt-4 p-4 bg-ui-bg-subtle border border-ui-border-error rounded-md">
                <div className="flex items-center gap-x-2">
                  <div className="w-5 h-5 rounded-full bg-ui-bg-error flex items-center justify-center">
                    <span className="text-xs text-ui-fg-on-inverted">!</span>
                  </div>
                  <Text className="text-sm text-ui-fg-error font-medium">
                    {formState.error}
                  </Text>
                </div>
              </div>
            )}
          </Modal.Body>
          
          <Modal.Footer className="px-0 sm:px-4">
            <div className="flex items-center justify-end gap-x-3 pt-6 border-t border-ui-border-base">
              <Button
                type="reset"
                variant="secondary"
                onClick={close}
                className="save-changes-btn border "
                data-testid="cancel-button"
              >
                Cancel
              </Button>
              <SubmitButton 
                className="save-changes-btn animated-button"
                data-testid="save-button"
              >
                Save Changes
              </SubmitButton>
            </div>
          </Modal.Footer>
        </form>
      </Modal>
    </>
  )
}

export default EditAddress