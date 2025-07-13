import type { SelectedPage } from '@/shared/types'
import React from 'react'

type Props = {

    setSelectedPage: (value: SelectedPage)=> void;
}

const BenefitSection = ({setSelectedPage}: Props) => {
  return (
    <div>BenefitSection</div>
  )
}

export default BenefitSection