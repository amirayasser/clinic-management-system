import { useAuth } from '@/auth/AuthContext';
import React from 'react'

const CustomerDashboard = () => {
  const { user } = useAuth();
  return (
    <div>welcome {user?.username}
    <img src={user?.image} alt="avatar" className='w-16 h-16 rounded-full' />
    </div>
  )
}

export default CustomerDashboard