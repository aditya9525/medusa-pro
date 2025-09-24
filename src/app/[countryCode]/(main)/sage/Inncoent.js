import React from 'react'
import InnocentBanner from './InnocentBanner'
import MightInnocent from './MightInnocent'
import ReadyApply from './ReadyApply'
import DiscoverMembership from './DiscoverMembership'
import ReceiveCarousal from './ReceiveCarousal'

const Inncoent = () => {
  return (
    <div>
        <InnocentBanner />
        <MightInnocent />
        <ReceiveCarousal />
        <ReadyApply />
        <DiscoverMembership />
    </div>
  )
}

export default Inncoent