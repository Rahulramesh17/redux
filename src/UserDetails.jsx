import React from 'react'
import { useSelector } from 'react-redux'

export default function UserDetails() {
    const data = useSelector((store) => store.user);
  return (
    <div>
      <h1>{data.username} , {data.balance}</h1>
    </div>
  )
}
