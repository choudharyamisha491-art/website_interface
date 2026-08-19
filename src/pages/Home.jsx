import React from 'react'
import Hero from '../components/Hero'
import { Company } from '../components/Company'
import { Services } from '../components/Services'
import Work from '../components/Work'
import { Teams } from '../components/Teams'
import { Contact } from '../components/Contact'

export const Home = () => {
  return (
    <div>
      <Hero/>
      <Company/>
      <Services/>
      <Work/>
      <Teams/>
      <Contact/>
    </div>
  )
}
